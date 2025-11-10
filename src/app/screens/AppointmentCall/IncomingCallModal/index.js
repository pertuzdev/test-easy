import React, { useEffect, useState } from 'react';
import { Text, View, StyleSheet, Vibration, Platform, Button } from 'react-native';
import PropTypes from 'prop-types';
import RNSystemSounds from '@dashdoc/react-native-system-sounds';
// Components

// Utils
import { dimens, colors } from '../../../utils';

// Components

import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ripple from 'react-native-material-ripple';

// Apollo
import LottieView from 'lottie-react-native';
import { RFValue } from 'react-native-responsive-fontsize';
import { verticalScale } from 'react-native-size-matters';

// import Modal from '../../../components/GenericModal/modal';
import Modal from 'react-native-modal';
import Avatar from '../../../components/Chat/header/avatar';
import { useSelector } from 'react-redux';
import { notify } from '../../../utils/notifications';
import { ripple } from '../../../../assets';

let INCOMING_CALL_TIMEOUT;
let interval;
function IncomingCallModal({ doctor, isVisible, accept, reject }) {
  const URL = doctor?.avatar ?? '';
  const fullName = doctor?.name;
  // EAS-1307
  const { userData } = useSelector((store) => store.loginSignupReducer);
  const signosVitals = userData?.signosVitals;
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    clearTimeout(INCOMING_CALL_TIMEOUT);
    if (isVisible) {
      INCOMING_CALL_TIMEOUT = setTimeout(() => {
        setVisible(true);
      }, 500);
    }
    return () => clearTimeout(INCOMING_CALL_TIMEOUT);
  }, [isVisible]);

  useEffect(() => {
    if (isVisible) {
      notifyCall();
    }
  }, [isVisible]);

  const notifyCall = () => {
    try {
      RNSystemSounds.play(
        Platform.select({
          android: RNSystemSounds.AndroidSoundIDs.TONE_CDMA_CALL_SIGNAL_ISDN_PING_RING,
          ios: RNSystemSounds.iOSSoundIDs.JBL_Confirm,
        })
      );
    } catch (error) {
      console.log(error);
    }


    Vibration.vibrate(500);
  };

  useEffect(() => {
    let intervalValue = Platform.OS === 'android' ? 2000 : 1200;
    if (isVisible) {
      interval = setInterval(() => {
        notifyCall();
      }, intervalValue);
    }

    return () => clearInterval(interval);
  }, [isVisible]);

  const renderButtons = () => (
    <View
      style={{
        width: '100%',
        justifyContent: 'space-around',
        flexDirection: 'row',
      }}
    >
      <Ripple
        rippleColor="#FFF"
        style={[styles.button, { backgroundColor: '#b14242' }]}
        onPress={reject}
      >
        <MaterialCommunityIcons style={styles.icon} name="phone-hangup" size={RFValue(24, 800)} />
      </Ripple>
      <Ripple rippleColor="#FFF" style={styles.button} onPress={accept}>
        <MaterialCommunityIcons style={styles.icon} name="phone" size={RFValue(24, 800)} />
      </Ripple>
    </View>
  );

  // EAS-1307
  useEffect(() => {
    if (signosVitals) {
      notify({
        title: 'Llamada entrante',
        description: `${fullName} te esta llamando...`,
        type: 'info',
      });
      clearInterval(interval);
    }
  }, [signosVitals]);

  if (signosVitals) { return null; }

  return (
    <>
      <View>
        <Modal isVisible={true}>
          <View style={styles.container}>
            <View style={{ alignItems: 'center', position: 'relative' }}>
              <LottieView
                autoPlay
                loop
                source={ripple}
                style={{
                  width: verticalScale(180),
                  height: verticalScale(110),
                  position: 'absolute',
                  bottom: 4,
                }}
              />
              <Avatar size="lg" URL={URL} rounded />
              <Text style={styles.fullName}>{fullName}</Text>
            </View>
            {renderButtons()}
          </View>
        </Modal>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 12,
    paddingTop: 16,
    borderRadius: 12,
    alignItems: 'center',
    flexDirection: 'column',
    width: dimens.width - 50,
    height: dimens.height * 0.5,
    justifyContent: 'space-around',
    backgroundColor: colors.dialogBackground,
  },
  fullName: {
    marginTop: verticalScale(12),
    fontSize: RFValue(18, 800),
    fontWeight: 'bold',
    color: '#fff',
    fontFamily: 'Poppins_300Light',
  },
  button: {
    width: verticalScale(60),
    height: verticalScale(60),
    elevation: 12,
    borderRadius: 60,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#47C079',
  },
  icon: {
    color: '#FFFFFF',
  },
});

IncomingCallModal.propTypes = {
  isVisible: PropTypes.bool.isRequired,
  accept: PropTypes.func.isRequired,
  reject: PropTypes.func.isRequired,
  doctor: PropTypes.shape({
    avatar: PropTypes.string,
    name: PropTypes.string,
  }),
};

export default IncomingCallModal;
