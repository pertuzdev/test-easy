import { useEffect, useContext, useState } from 'react';
// Utils
import { notify } from '../../utils/notifications';
import { CallChatContext } from '../CallChatHook/store';
import { getAppointmentDetails } from '../../services/ScreenAPI/AppointmentAPI';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';

export default function AppointmentStatus(props) {
  const { appointmentId, goBack } = props;
  const [loading, setLoading] = useState();
  async function getAppointmentInfo() {
    try {
      setLoading(true);
      const response = await getAppointmentDetails({
        token,
        appointment_id: appointmentId,
      });
      if (response?.data?.data?.status === 'complete') {
        goBack();
        notify({
          title: 'Consulta finalizada',
          description: 'Su consulta inmediata ha finalizado',
          type: 'info',
          visibilityTime: 5000,
        });
      }
    } catch (error) {
      setLoading(false);
      firebase.crashlytics().log('AppointmentStatus failed');
      firebase.crashlytics().recordError(error);
    } finally {
      setLoading(false);
    }
  }

  const { callInProgress } = useContext(CallChatContext);

  // Chat will not close if call is in progress (specialist 30 mints over)
  useEffect(() => {
    if (callInProgress) {return;}
    getAppointmentInfo();
  }, [appointmentId, callInProgress]);

  return null;
}
