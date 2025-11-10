import { useEffect, useState } from 'react';
import { Keyboard, StatusBar } from 'react-native';
import { IS_ANDROID } from '../../utils';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { OneSignal } from 'react-native-onesignal';
import { getAppointmentDetails } from '../../services/ScreenAPI/AppointmentAPI';
import { setCredit, setUserData } from '../../redux/LoginSignup/LoginSignupSlice';
import { setAppointmentDetails } from '../../redux/Appointment/AppointmentSlice';
import { navigate, resetRoot } from '../../navigation/RouterServices';
import { GetPersonalInfo } from '../../services/ScreenAPI/PersonalInfoAPI';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';
import database from '@react-native-firebase/database';


function useChatCall() {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const { token } = useSelector((store) => store.loginSignupReducer);
  const { isAppointmentRated } = useSelector((store) => store.userAppointmentReducer);
  const [isIncomingCall, setIsIncomingCall] = useState(false);
  const [callInProgress, setCallInProgress] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [doctor, setDoctor] = useState(null);
  const [messagesCount, setMessagesCount] = useState(0);
  const [newMessage, setNewMessage] = useState(null);
  const [callStatus, setCallStatus] = useState(null);
  const [chatClientStatus, setChatClientStatus] = useState(null);
  const [appointmentId, setAppointmentId] = useState(null);
  const [vonageSessionId, setVonageSessionId] = useState(null);

  const chatVideoSession = `chats/appointment${appointmentId}/call`;

  // EAS-476: Notification card is still appearing over video call screen when patient accept video call
  useEffect(() => {
    OneSignal.InAppMessages.setPaused(callInProgress);
  }, [callInProgress]);

  useEffect(() => {
    const chatVideoRef = database().ref(chatVideoSession);

    const onValueChange = chatVideoRef.on('value', (snapshot) => {
      const data = snapshot.val();
      if (data?.isIncomingCall) {
        setDoctor(data);
        Keyboard.dismiss();
      }
      setIsIncomingCall(data?.isIncomingCall);
      setVonageSessionId(data?.vonageSessionId);
    });

    // Cleanup listener
    return () => chatVideoRef.off('value', onValueChange);
  }, [chatVideoSession]);

  async function getSingleAppointmentDetails(id) {
    try {
      const response = await getAppointmentDetails({
        token,
        appointment_id: id,
      });
      await Promise.all([
        dispatch(setAppointmentDetails(response?.data?.data)),
        navigate('Notification'),
      ]);
      if (response?.data?.data?.type === 'specialty') {
        navigate('AppointmentDetails');
      } else if (isAppointmentRated) {
        navigate('AppointmentDetailsConsultas');
      } else {
        navigate('FeedBackScreen', {
          appointmentId: id,
          navigateTo: 'AppointmentDetailsConsultas',
        });
      }
    } catch (e) {
      firebase.crashlytics().log('getSingleAppointmentDetails error failure');
      firebase.crashlytics().recordError(e);
    }
  }

  async function getSingleAppointmentDetailsOnOpenScreen(id) {
    try {
      await GetInfo();
      const response = await getAppointmentDetails({
        token,
        appointment_id: id,
      });
      dispatch(setAppointmentDetails(response?.data?.data));
      resetRoot('DrawerLoged');
      navigate('Notification');
      if (response?.data?.data?.type === 'specialty') {
        navigate('AppointmentDetails');
      } else if (isAppointmentRated) {
        navigate('AppointmentDetailsConsultas');
      } else {
        navigate('FeedBackScreen', {
          appointmentId: id,
          navigateTo: 'AppointmentDetailsConsultas',
        });
      }
    } catch (e) {
      firebase.crashlytics().log('getSingleAppointmentDetailsOnOpenScreen error failure');
      firebase.crashlytics().recordError(e);
    }
  }

  async function GetInfo() {
    try {
      const response = await GetPersonalInfo({ token });
      dispatch(setUserData(response?.data?.user));
      dispatch(setCredit(response?.data?.credits));
    } catch (error) {
      firebase.crashlytics().log('get data failed Home failure');
      firebase.crashlytics().recordError(error);
    }
  }

  useEffect(() => {
    OneSignal.Notifications.addEventListener('click', (openedEvent) => {
      const { notification } = openedEvent;
      if (notification?.additionalData) {
        const { notificationType, appointmentId } = notification.additionalData;
        switch (notificationType) {
          case 'COMPLETED_APPOINTMENT_MD':
          case 'COMPLETED_APPOINTMENT':
            setTimeout(() => {
              getSingleAppointmentDetails(appointmentId);
            }, 4000);
            break;
          default:
            break;
        }
      }
    });
  }, []);

  useEffect(() => {
    const appointmentId = doctor?.appointmentId;
    const newMessageAppointmentId = newMessage?.attrs?.appointmentId;
    if (callInProgress && newMessage && !isHidden && newMessageAppointmentId === appointmentId) {
      setMessagesCount((count) => count + 1);
      setNewMessage(null);
    }
  }, [newMessage, doctor, isHidden, callInProgress]);

  function rejectCall() {
    database().ref(chatVideoSession).update({
      isIncomingCall: false,
      lastUserAction: 'rejectCall',
      patient_update_date: new Date().toISOString(),
    });
    setCallInProgress(false);
    setDoctor(null);
  }

  function disconnectCall() {
    if (IS_ANDROID) {StatusBar.setBackgroundColor('transparent');}
    setIsHidden(true);
    setMessagesCount(0);
    setNewMessage(null);
    setDoctor(null);
    database().ref(chatVideoSession).update({
      isIncomingCall: false,
      lastUserAction: 'disconnectCall',
      patient_update_date: new Date().toISOString(),
    });
    setCallInProgress(false);
  }

  function acceptCall() {
    Keyboard.dismiss();
    setIsHidden(false);
    database().ref(chatVideoSession).update({
      isIncomingCall: false,
      lastUserAction: 'acceptCall',
      patient_update_date: new Date().toISOString(),
    });
    setCallInProgress(true);
  }

  function hideVideoCallScreen() {
    if (IS_ANDROID) {StatusBar.setBackgroundColor('transparent');}
    setIsHidden(true);
    setMessagesCount(0);
    setNewMessage(null);
    navigation.navigate('ChatScreen', {
      doctor: { ...doctor, appointmentId: doctor?.appointmentId, isHere: true },
    });
  }
  function onOpenCall() {
    if (IS_ANDROID) {StatusBar.setBackgroundColor('#FFF');}
    setIsHidden(false);
    Keyboard.dismiss();
  }
  function onCloseCall() {
    if (IS_ANDROID) {StatusBar.setBackgroundColor('transparent');}
    setIsHidden(true);
    setNewMessage(null);
  }

  return {
    chatClientStatus,
    isIncomingCall,
    doctor,
    callInProgress,
    isHidden,
    messagesCount,
    vonageSessionId,
    callStatus,
    setChatClientStatus,
    onCloseCall,
    setNewMessage,
    setCallStatus,
    onOpenCall,
    rejectCall,
    acceptCall,
    disconnectCall,
    hideVideoCallScreen,
    setIsIncomingCall,
    setDoctor,
    setAppointmentId,
  };
}

export default useChatCall;
