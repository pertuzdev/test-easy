import React, { useEffect, useState } from 'react';
import Consultas from '../../../components/ConsultasComponent/Consultas';
import { goBack, navigate } from '../../../navigation/RouterServices';
import { useTranslation } from 'react-i18next';
import {
  createAppointment,
  getAppointmentDetails,
} from '../../../services/ScreenAPI/AppointmentAPI';
import { useDispatch, useSelector } from 'react-redux';
import LoadingModal from '../../../components/Loders/LoadingModal';
import { setAppointmentTimeDetails, setAppointmentId, setIsAppointmentRated } from '../../../redux/Appointment/AppointmentSlice';
import { setCredit, setDeliveryAmount, setSelectedCoupon, setUserData } from '../../../redux/LoginSignup/LoginSignupSlice';
import { GetPersonalInfo } from '../../../services/ScreenAPI/PersonalInfoAPI';
import { screenMappings } from '../../../utils/getMerchant';
import { setColor, setFullObject, setImageURl } from '../../../redux/Dashboard/DashboardSlice';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';
import { GetBeneficiary } from '../../../services/ScreenAPI/PlansAPI';
import dayjs from 'dayjs';
import 'dayjs/locale/es';
import isBetween from 'dayjs/plugin/isBetween';
import isoWeek from 'dayjs/plugin/isoWeek';
import { notify } from '../../../utils/notifications';
import { setUploadedFilesURLS } from '../../../redux/Cart/CartSlice';

dayjs.extend(isBetween);
dayjs.extend(isoWeek);

function ConsultasMedicas1() {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const [value, setValue] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [appointmentLoading, setAppointmentLoading] = useState(false);
  const [isOutOffice, setIsOutOffice] = useState(false);
  const [isOutOfficeScheduleMessage, setIsOutOfficeScheduleMessage] = useState('');
  const [selectedOption, setSelectedOption] = useState(1);
  const { userData, token, instantAppointmentPrice } = useSelector((store) => store.loginSignupReducer);
  const { fullObject } = useSelector((store) => store.dashboardReducer);
  const [beneficiaryList, setBeneficiaryList] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState(userData?.id);

  async function getUserInfo() {
    try {
      const response = await GetPersonalInfo({ token });
      await Promise.all([
        dispatch(setUserData(response?.data?.user)),
        dispatch(setCredit(response?.data?.credits)),
      ]);
    } catch (error) {
      firebase.crashlytics().log('getUserInfo() error');
      firebase.crashlytics().recordError(error);
    }
  }

  async function getAllBeneficiary() {
    try {
      const response = await GetBeneficiary({ token });
      setBeneficiaryList(response?.data?.beneficiaries);
      const minors = response?.data?.beneficiaries.filter(beneficiary => {
        const birthDate = new Date(beneficiary.date_of_birth);
        const age = new Date().getFullYear() - birthDate.getFullYear();
        return age < 18;
      });
      if (minors.length > 0 && fullObject?.type !== 'pediatric') {
        //add your self to the list
        minors.unshift({
          id: userData?.id,
          first_name: 'Es para mí.',
          date_of_birth: userData?.date_of_birth,
          avatar: userData?.avatar,
          email: userData?.email,
          last_name: '',
          phone_number: userData?.phone_number,
          sex: userData?.sex,
          type_of_blood: userData?.type_of_blood,
        });
      } else {
        setSelectedUserId(minors[0]?.id);
      }
      minors.forEach(el => {
        el.age = `${new Date().getFullYear() - new Date(el.date_of_birth).getFullYear()}`;
      });
      setBeneficiaryList(minors);
    } catch (error) {
      firebase.crashlytics().log('Get beneficiaries list error');
      firebase.crashlytics().recordError(error);
    }
  }

  async function getAppointmentInfo() {
    try {
      await getUserInfo();
      if (userData?.active_appointment_id) {
        const response = await getAppointmentDetails({
          token,
          appointment_id: userData?.active_appointment_id,
        });
        if (response?.data?.data?.status === 'pending') {
          const { color, imageUrl, fullObject } = screenMappings[response?.data?.data?.type];
          await Promise.all([
            dispatch(setColor(color)),
            dispatch(setImageURl(imageUrl)),
            dispatch(setFullObject(fullObject)),
            dispatch(setAppointmentId(userData?.active_appointment_id)),
          ]);

          goBack();
          navigate('MedicalConsultation');
        } else if (
          response?.data?.data?.status === 'ongoing' ||
          response?.data?.data?.status === 'assigned'
        ) {
          const doctor = {
            _id: response?.data?.data?.doctor?.id,
            appointmentId: response?.data?.data?.id,
            avatar: response?.data?.data?.doctor?.avatar,
            name: response?.data?.data?.doctor?.full_name,
            username: response?.data?.data?.doctor?.chat_username,
            sex: response?.data?.data?.doctor?.sex,
            type: response?.data?.data?.type,
          };
          if (response?.data?.channel === 'call') {
            doctor.vonageSessionId = response?.data?.data?.patientVideo?.session_id;
            doctor.token = response?.data?.data?.patientVideo?.token;
          }
          goBack();
          navigate('ChatScreen', { doctor });
        }
      }
    } catch (error) {
      firebase.crashlytics().log('getAppointmentInfo() error');
      firebase.crashlytics().recordError(error);
    }
  }

  useEffect(() => {
    async function getPsychologySchedule() {
      if (fullObject?.type !== 'psychology') { return; }

      try {
        const response = await fetch('https://timeapi.io/api/time/current/zone?timeZone=America%2FCosta_Rica');
        const data = await response.json();
        const serverTime = dayjs(data.datetime);

        const currentTimeFormatted = serverTime.format('hh:mm A');
        const dayNames = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
        const currentDayName = dayNames[serverTime.isoWeekday() % 7];

        const schedules = {
          default: [
            { days: [1, 3, 5], start: '07:00', end: '20:00' },
            { days: [2, 4], start: '07:00', end: '21:30' },
            { days: [6], start: '07:00', end: '12:00' },
          ],
        };

        const applicableSchedule = schedules.default;
        const todaySchedule = applicableSchedule.find((schedule) =>
          schedule.days.includes(serverTime.isoWeekday())
        );

        if (todaySchedule) {
          const startTime = dayjs(todaySchedule.start, 'HH:mm');
          const endTime = dayjs(todaySchedule.end, 'HH:mm');

          if (!serverTime.isBetween(startTime, endTime)) {
            setIsOutOffice(true);
            setIsOutOfficeScheduleMessage(
              `Hoy es ${currentDayName}. Fuera de horario. Atendemos de ${dayjs(todaySchedule.start, 'HH:mm').format('hh:mm a')} a ${dayjs(todaySchedule.end, 'HH:mm').format('hh:mm a')} hora de América Central. La hora actual es ${currentTimeFormatted}.`
            );
          } else {
            setIsOutOffice(false);
            setIsOutOfficeScheduleMessage('');
          }
        } else {
          setIsOutOffice(true);
          setIsOutOfficeScheduleMessage(
            `Hoy es ${currentDayName} y no hay atención disponible. La hora actual en América Central es ${currentTimeFormatted}.`
          );
        }
      } catch (error) {
        console.error('Error obteniendo la hora del servidor:', error);
        firebase.crashlytics().log('getPsychologySchedule() error');
        firebase.crashlytics().recordError(error);
      }
    }

    async function getAllData() {
      try {
        setLoading(true);
        await Promise.all(
          [getAppointmentInfo()],
          [getAllBeneficiary()],
        );
        await getPsychologySchedule();
      } catch (error) {
        setLoading(false);
        firebase.crashlytics().log('useEffect() error');
        firebase.crashlytics().recordError(error);
      } finally {
        setLoading(false);
      }
    }


    getAllData();
  }, []);

  async function createDoctorAppointment() {
    try {
      setAppointmentLoading(true);
      const response = await createAppointment({
        token,
        type: fullObject.type,
        chat: selectedOption === 1 ? 'call' : 'chat',
        symptoms: [],
        reason: value,
        beneficiary_id: selectedUserId === userData?.id ? null : selectedUserId,
      });
      await getUserInfo();
      await Promise.all([dispatch(setAppointmentId(response?.data?.data?.id))]);
      dispatch(setIsAppointmentRated(false));
      goBack();
      navigate('MedicalConsultation');
    } catch (e) {
      setAppointmentLoading(false);
      firebase.crashlytics().log('createDoctorAppointment() error');
      firebase.crashlytics().recordError(e);
    } finally {
      setAppointmentLoading(false);
    }
  }

  async function removeAppliedData() {
    await Promise.all[
      (dispatch(setSelectedCoupon({})),
        dispatch(setDeliveryAmount(null)),
        dispatch(setUploadedFilesURLS([])))
    ];
  }

  async function createPaymentAppointment() {
    try {
      setAppointmentLoading(true);
      await getUserInfo();
      dispatch(
        setAppointmentTimeDetails({
          selectedDate: dayjs().format('YYYY-MM-DD'),
          selectedTime: dayjs().format('hh:mm a'),
          reason: value,
          planAmoutObj: {
            type: fullObject?.type,
            totalAmount: instantAppointmentPrice,
            currency: 'USD',
          },
          checkoutData: {
            hasSubscription: userData?.active_plan,
            discountEasyMD: '0.00',
            regular_price: instantAppointmentPrice,
          },
          type: fullObject?.type,
          beneficiary_id: selectedUserId,
          chat: selectedOption === 1 ? 'call' : 'chat',
        })
      );
      await removeAppliedData();
      navigate('PaymentScreenAppointment');
    } catch (e) {
      const errorMessage = e.response?.data?.message || e.message || t('error.unexpected');
      notify({
        title: t('error.title'),
        description: errorMessage,
        type: 'error',
      });
      setAppointmentLoading(false);
      firebase.crashlytics().log('createPaymentAppointment() error');
      firebase.crashlytics().recordError(e);
    } finally {
      setAppointmentLoading(false);
    }
  }

  return (
    <>
      <Consultas
        headerTitle={fullObject?.title}
        innerTitle={t('medical_consult.almost_there')}
        value={value}
        setValue={(value) => {
          setValue(value);
          if (value.trim() !== '') {
            setError(null);
          } else {
            setError(t('medical_consult.error'));
          }
        }}
        isOutOffice={isOutOffice}
        isOutOfficeScheduleMessage={isOutOfficeScheduleMessage}
        selectedOption={selectedOption}
        loading={appointmentLoading}
        error={error}
        errorMessage={error}
        onPressActualiza={() => {
          if (value.trim() !== '') {
            if (fullObject?.isBilling) {
              createPaymentAppointment();
            } else {
              createDoctorAppointment();
            }
          } else {
            setError(t('medical_consult.error'));
          }
        }}
        onPressEmpezar={() => {
          navigate('MedicalData');
        }}
        videoOnPress={() => {
          setSelectedOption(1);
        }}
        chatOnPress={() => {
          setSelectedOption(2);
        }}
        beneficiaryList={beneficiaryList}
        selectedUserId={selectedUserId}
        setSelectedUserId={setSelectedUserId}
        appointmentType={fullObject?.type}
        isBilling={fullObject?.isBilling}
      />
      <LoadingModal visible={loading} />
    </>
  );
}

export default ConsultasMedicas1;
