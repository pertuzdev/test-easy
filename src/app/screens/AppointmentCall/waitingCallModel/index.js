import React, { useEffect, useState } from 'react';
import { Text, View, StyleSheet, Image } from 'react-native';
import { verticalScale } from 'react-native-size-matters';
import { RFValue } from 'react-native-responsive-fontsize';
import { font } from '../../../utils';
import { setIncommingCall } from '../../../redux/LoginSignup/LoginSignupSlice';
import { useDispatch, useSelector } from 'react-redux';
import GenericModal from '../../../components/GenericModal';
import { useTranslation } from 'react-i18next';

function WaitingCallModal() {
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const { incomingCall, token } = useSelector((store) => store.loginSignupReducer);

  const appointmentId = incomingCall?.appointmentId;
  const [data, setData] = useState({});
  const isVisible = !!incomingCall;

  async function getAppointmentDetails() {
    const response = await getAppointmentDetails({
      token,
      appointment_id: appointmentId,
    });
    setData(response?.data?.data);
  }

  useEffect(() => {
    if (isVisible && appointmentId) {
      getAppointmentDetails();
    }
  }, [isVisible, appointmentId]);

  const onClose = () => {
    dispatch(setIncommingCall(null));
  };

  const doctorInfo = () => {
    const { full_name, avatar } = data?.doctor ?? {};
    return (
      <View style={styles.doctorInfo}>
        <Image style={styles.image} source={{ uri: avatar }} />
        <Text style={font(700, 16)}>{full_name}</Text>
      </View>
    );
  };

  return (
    <GenericModal title={t('waiting_call_moodal.heading')} onClose={onClose} isVisible={true}>
      <View style={styles.content}>
        {doctorInfo()}
        <Text style={styles.description}>{t('waiting_call_moodal.title')}</Text>
      </View>
    </GenericModal>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingTop: 15,
    borderRadius: 12,
    minHeight: verticalScale(100),
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  description: {
    textAlign: 'center',
    marginVertical: 12,
    fontSize: RFValue(13, 800),
    fontFamily: 'Poppins_400Regular',
    backgroundColor: 'rgba(0,255,0,0.1)',
    paddingVertical: 2,
    borderRadius: 6,
  },
  doctorInfo: {
    flex: 1,
    flexDirection: 'row',
  },
  image: {
    width: 52,
    height: 52,
    marginRight: 12,
    borderRadius: 12,
    backgroundColor: '#DDDDDD',
  },
});

export default WaitingCallModal;
