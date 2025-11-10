import { useState } from 'react';
import { createAppointment } from './AppointmentAPI';
import { goBack, navigate } from '../../navigation/RouterServices';
import { useDispatch, useSelector } from 'react-redux';
import dayjs from 'dayjs';
import { doAppointmentPayment } from './PaymentAPI';
import { notify } from '../../utils/notifications';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';
import { setAppointmentId, setIsAppointmentRated } from '../../redux/Appointment/AppointmentSlice';
import { OneSignal } from 'react-native-onesignal';
import { useTranslation } from 'react-i18next';

function useAppointment() {
  const dispatch = useDispatch();
  const [specialistLoading, setSpecialistLoading] = useState(true);
  const { fullObject } = useSelector((store) => store.dashboardReducer);
  const { token, defaultAtmCard, userData, selectCoupon } = useSelector((store) => store.loginSignupReducer);
  const { selectDoctor, appointmentTimeDetails } = useSelector(
    (store) => store.userAppointmentReducer
  );
  const { t } = useTranslation();

  async function createSpecialistAppointment(type = 'UNKNOWN') {
    try {
      setSpecialistLoading(true);
      const response = await createAppointment({
        id: selectDoctor?.id,
        token: token,
        type: fullObject.type,
        chat: appointmentTimeDetails?.in_person ? 'in_person' : appointmentTimeDetails?.chat || 'call',
        symptoms: [],
        reason: appointmentTimeDetails?.reason,
        beneficiary_id: appointmentTimeDetails.beneficiary_id === userData?.id ? null : appointmentTimeDetails.beneficiary_id,
        date: appointmentTimeDetails?.selectedDate,
        time: dayjs(appointmentTimeDetails?.selectedTime, 'h:mm A').format('hh:mm a'),
      });
      if (response?.data?.data?.id) {
        try {
          await doAppointmentPayment({
            token,
            appointment_id: response?.data?.data?.id,
            amount: appointmentTimeDetails?.planAmoutObj?.totalAmount,
            cardToken: defaultAtmCard?.card_token,
            coupon: selectCoupon === null ? null : selectCoupon?.couponValue,
          });
          let timestamp = Math.floor(Date.now() / 1000);
          const amount_spent = appointmentTimeDetails?.planAmoutObj?.totalAmount;
          OneSignal.Session.addOutcomeWithValue(`PURCHASE_${String(type).toUpperCase()}`, amount_spent);
          OneSignal.User.addTags({
            last_order: `${timestamp}`,
            amount_spent: `${amount_spent}`,
          });
        } catch (error) {
          const errorMessage = error.response?.data?.message || error.message || t('error.unexpected');
          notify({
            title: t('error.title'),
            description: errorMessage,
            type: 'error',
          });
          firebase.crashlytics().log('useAppointment() appoitment payment failed');
          firebase.crashlytics().recordError(error);
        }
      }
      const navigateTo = fullObject.isBilling ? 'MedicalConsultation' : 'Specelist';

      if (fullObject.isBilling) {
        await Promise.all([dispatch(setAppointmentId(response?.data?.data?.id))]);
        dispatch(setIsAppointmentRated(false));
      }

      Promise.all([navigate('LottieContainer', { navigateTo: navigateTo })]);
    } catch (e) {
      const errorMessage = e.response?.data?.message || e.message || t('error.unexpected');
      notify({
        title: t('error.title'),
        description: errorMessage,
        type: 'error',
      });
      firebase.crashlytics().log('useAppointment() appoitment payment root failed');
      firebase.crashlytics().recordError(e);
      goBack();
      setSpecialistLoading(false);
    } finally {
      setSpecialistLoading(false);
    }
  }
  return {
    createSpecialistAppointment,
    specialistLoading,
  };
}

export default useAppointment;
