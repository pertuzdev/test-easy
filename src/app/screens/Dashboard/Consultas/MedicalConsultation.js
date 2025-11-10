import React, { useEffect, useState } from 'react';
import ConsultasMedicas from '../../../components/ConsultasComponent/ConsultasMedicas';
import { goBack } from '../../../navigation/RouterServices';
import {
  deleteAppointment,
  getAppointmentDetails,
} from '../../../services/ScreenAPI/AppointmentAPI';
import { useDispatch, useSelector } from 'react-redux';
import { GetPersonalInfo } from '../../../services/ScreenAPI/PersonalInfoAPI';
import { setCredit, setUserData } from '../../../redux/LoginSignup/LoginSignupSlice';
import { useTranslation } from 'react-i18next';
import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';
import analytics from '@react-native-firebase/analytics';
import { OneSignal } from 'react-native-onesignal';
import { CommonActions, useNavigation } from '@react-navigation/native';
import Modal from 'react-native-modal';
import { Text, View } from 'react-native';
import { TouchableOpacity } from 'react-native';
import { colors, font } from '../../../utils';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { PrimaryButton } from '../../../components';
import { styles } from './MedicalConsultation.style';

function MedicalConsultation() {
  const [loading, setLoading] = useState(false);
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { apointemntId } = useSelector((store) => store.userAppointmentReducer);
  const { token } = useSelector((store) => store.loginSignupReducer);
  const [isMounted, setIsMounted] = useState(true);
  const [doctor, setDoctor] = useState({});
  const [eventSent, setEventSent] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const navigation = useNavigation();

  async function deleteAppointmentInfo() {
    try {
      setLoading(true);
      await deleteAppointment({
        token,
        appointment_id: apointemntId,
      });
      await getUserInfo();
      goBack();
    } catch (error) {
      setLoading(false);
      firebase.crashlytics().log('MedicalConsultation deleteAppointmentInfo() error');
      firebase.crashlytics().recordError(error);
    } finally {
      setLoading(false);
    }
  }

  const getAppointmentInfo = async () => {
    try {
      const response = await getAppointmentDetails({
        token,
        appointment_id: apointemntId,
      });
      const status = response?.data?.data?.status;
      if (status === 'ongoing' || status === 'assigned') {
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
        setIsMounted(false);

        if (!eventSent) {
          const medical_type = response?.data?.data?.type;
          await analytics().logEvent(`medical_appointment_${String(medical_type).toLowerCase()}`, {
            id: apointemntId,
            description: 'Medical appointment started',
          });
          OneSignal.Session.addOutcome(`MEDICAL_APPOINTMENT_${String(medical_type).toUpperCase()}`);
          setEventSent(true);
        }

        setIsModalVisible(false);
        setDoctor(doctor);
      }
      status === 'complete' && goBack();
    } catch (error) {
      firebase.crashlytics().log('MedicalConsultation getAppointmentInfo() error');
      firebase.crashlytics().recordError(error);
    }
  };

  useEffect(() => {
    const pollingInterval = setInterval(() => {
      if (isMounted) {
        getAppointmentInfo();
      }
    }, 8000);

    return () => {
      clearInterval(pollingInterval);
    };
  }, [isMounted]);

  useEffect(() => {
    getAppointmentInfo();
  }, []);

  useEffect(() => {
    navigation.dispatch((state) => {
      const homeIndex = state.routes.findIndex((r) => r.name === 'Home');
      const medicalConsultationIndex = state.routes.findIndex((r) => r.name === 'MedicalConsultation');

      if (homeIndex === -1 || medicalConsultationIndex === -1 || homeIndex > medicalConsultationIndex) {
        return state;
      }

      const routes = [state.routes[homeIndex], state.routes[medicalConsultationIndex]];

      return CommonActions.reset({
        index: routes.length - 1,
        routes,
      });
    });
  }, [navigation]);

  async function getUserInfo() {
    try {
      const response = await GetPersonalInfo({ token });
      await Promise.all([
        dispatch(setUserData(response?.data?.user)),
        dispatch(setCredit(response?.data?.credits)),
      ]);
    } catch (error) {
      firebase.crashlytics().log('MedicalConsultation getUserInfo() error');
      firebase.crashlytics().recordError(error);
    }
  }

  return (
    <>
      <ConsultasMedicas
        headerTitle={t('medical_consultation.heading')}
        innerTitle={t('medical_consultation.innerTitle')}
        innerDesc={t('medical_consultation.innerDesc')}
        belowTitle={t('medical_consultation.belowTitle')}
        belowDesc={t('medical_consultation.belowDesc')}
        loading={loading}
        doctor={doctor}
        onPressCancel={() => {
          setIsModalVisible(true);
        }}
      />
      <Modal isVisible={isModalVisible}>
        <View style={{
          flex: 1,
          justifyContent: 'center',
        }}>
          <View style={{
            backgroundColor: colors.backgroundColor,
            padding: 20,
            borderRadius: 10,
          }}>
            <TouchableOpacity
              onPress={() => setIsModalVisible(false)}
              style={{
                alignSelf: 'flex-end',
              }}
            >
              <AntDesign name="close" size={24} color={colors.primaryColor1} />
            </TouchableOpacity>
            <Text style={{
              ...font(600, 20, colors.primaryColor1),
              textAlign: 'center',
              marginBottom: 20,
            }}>
              {t('waiting_room.are_you_sure')}
            </Text>

            <Text style={{
              ...font(600, 16, colors.primaryColor1),
              textAlign: 'center',
              marginBottom: 10,
            }}>
              {t('waiting_room.reschedule_advice')}
            </Text>
            <PrimaryButton
              title={t('primary_button.wait_appointment')}
              onPress={() => {
                setIsModalVisible(false);
              }}
              buttonStyles={styles.btnBoxStyle}
              textStyles={styles.btnBoxTextStyle} />

            <View style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 10 }}>
              <View style={{ flex: 1, height: 1, backgroundColor: colors.primaryColor1 }} />
              <View>
                <Text style={{ width: 50, textAlign: 'center', ...font(600, 16, colors.primaryColor1) }}>O</Text>
              </View>
              <View style={{ flex: 1, height: 1, backgroundColor: colors.primaryColor1 }} />
            </View>

            <PrimaryButton
              title={t('primary_button.cancel_appointment')}
              onPress={() => {
                setIsModalVisible(false);
                deleteAppointmentInfo();
              }}
              buttonStyles={[styles.btnBoxStyleSecondary]}
              textStyles={styles.btnBoxTextStyleSecondary} />
          </View>
        </View>
      </Modal>
    </>
  );
}

export default MedicalConsultation;
