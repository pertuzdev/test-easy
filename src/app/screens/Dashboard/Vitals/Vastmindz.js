import React, { useEffect, useState, useRef, useCallback } from 'react';
import {
  View,
  Text,
  Platform,
  SafeAreaView,
  Image,
  NativeEventEmitter,
  NativeModules,
  Animated,
  AppState,
  StyleSheet,
  Alert,
} from 'react-native';
import RppgCameraView from './VastMindzNativeFile/RppgCamera';
import requestCameraPermission from './requestCameraPermission';
import common_styles from './commonStyles';
import { hp, wp, font, dimens, pixel, colors, IS_ANDROID } from '../../../utils';
import { SquareImage } from '../../../../assets/icons';
import { useIsFocused, StackActions } from '@react-navigation/native';
import KeepAwake from 'react-native-keep-awake';
import { useSelector } from 'react-redux';
import { goBack, navigate } from '../../../navigation/RouterServices';
import { PrimaryButton } from '../../../components';
import { useTranslation } from 'react-i18next';
import { uploadVitals } from '../../../services/ScreenAPI/VitalsRecordApi';
import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';

const _stress = ['Ninguno', 'Bajo', 'Normal', 'Elevado', 'Muy alto'];

function Vastmindz({ navigation, route }) {
  const { t } = useTranslation();
  const { userData, token, vitals } = useSelector((store) => store.loginSignupReducer);
  const tokens = vitals;
  const hasPlan = userData?.active_plan ? true : false;
  const { RppgModule, RPPGCommon } = NativeModules;
  const REACT_APP_RPPG_TOKEN = tokens?.rppg_token;
  const REACT_APP_SOCKET_URL = tokens?.socket_url;

  const [bpm, setBpm] = useState(0);
  const [oxygen, setOxygen] = useState(0);
  const [rr, setRr] = useState(0);
  const [stressStatus, setStressStatus] = useState('');
  const [systolic, setSystolic] = useState(0);
  const [diastolic, setDiastolic] = useState(0);
  const [slider, setSlider] = useState(0);
  const [granted, setGranted] = useState(false);
  const [uploaded, setUploaded] = useState(false);
  const [timeoutId, setTimeoutId] = useState(null);
  const [vitalsScannedFinished, setVitalsScannedFinished] = useState(false);
  const [screenFocusListener, setScreenFocusListener] = useState(false);

  const loaderValue = useRef(new Animated.Value(0)).current;
  const width = loaderValue.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
    extrapolate: 'clamp',
  });

  const [status, setStatus] = useState(t('vitals.initializing'));

  const rppgCallbackEmitter =
    Platform.OS === 'android'
      ? new NativeEventEmitter(RppgModule)
      : new NativeEventEmitter(RPPGCommon);

  const [invalidToken, setInvalidToken] = useState(false);

  useEffect(() => {
    if (invalidToken) {
      cleanUp();
      Alert.alert(t('vitals.errorTitle'), t('vitals.errorMessage'));
      navigate('Vitals');
    }
  }, [invalidToken]);

  const subscription = rppgCallbackEmitter.addListener('SocketCallback', (callback) => {
    if (callback.auth_error) {
      setInvalidToken(true);
    } else {
      try {
        const jsonResponse = JSON.parse(callback.event);
        const data = jsonResponse.data;
        if (jsonResponse.messageType === 'MEASUREMENT_MEAN_DATA') {
          setBpm(data.bpm);
          setOxygen(data.oxygen);
          setRr(data.rr);
          setStressStatus(data.stressStatus);
        } else if (jsonResponse.messageType === 'MEASUREMENT_STATUS') {
          const messages = {
            'Interference detected': t('vitals.status.interference'),
            'Calibrating': t('vitals.status.calibrating'),
            'Success': t('vitals.status.success'),
            'Recalibrating': t('vitals.status.recalibrating'),
          };
          setStatus(messages[data.statusMessage] || data.statusMessage);
        } else if (jsonResponse.messageType === 'BLOOD_PRESSURE') {
          setSystolic(data.systolic);
          setDiastolic(data.diastolic);
        }
      } catch (error) {
        firebase.crashlytics().log('rppgCallbackEmitter()');
        firebase.crashlytics().recordError(error);
      }
    }
  });

  const showData = (vital) => {
    if (vital === 0 || vital === 'NO_DATA' || vital === null || vital === 'null') {
      return null;
    }
    return vital;
  };

  useEffect(() => {
    if (
      showData(bpm) &&
      showData(rr) &&
      showData(oxygen) &&
      showData(stressStatus) &&
      showData(systolic) &&
      showData(diastolic)
    ) {
      setVitalsScannedFinished(true);
    } else {
      setVitalsScannedFinished(false);
    }
  }, [bpm, showData, systolic, diastolic, rr, oxygen, stressStatus]);

  const results = {
    bpm: showData(bpm),
    rr: showData(rr),
    oxygen: showData(oxygen),
    stressStatus: showData(stressStatus),
    bp: showData(systolic) ? showData(systolic) + '/' + showData(diastolic) : '',
  };

  function cleanUp() {
    if (screenFocusListener) {
      screenFocusListener();
    }
    subscription.remove();
    if (IS_ANDROID && granted) {
      onStop();
      RppgModule.destroy(() => { });
    }
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
    if (!IS_ANDROID && granted) {
      RPPGCommon.destroy();
    }
  }

  const isFocused = useIsFocused();

  useEffect(() => {
    (async function () {
      if (vitalsScannedFinished && !uploaded) {
        cleanUp();
        setUploaded(true);
        const stress = _stress.indexOf(stressStatus);
        if (hasPlan) {
          try {
            await uploadVitals({
              data: {
                bpm: results.bpm,
                rr: results.rr,
                oxygen: results.oxygen,
                stress: stress >= 0 ? stress : 0,
                systolic: systolic,
                diastolic: diastolic,
              },
              token,
            });
            navigation.dispatch(StackActions.pop());
            navigation.dispatch(StackActions.push('VitalResults', { data: results }));
            if (!isFocused) {
              Alert.alert(t('vitals.uploaded')); // i18n
            }
          } catch (e) {
            firebase.crashlytics().log('Vastmindz useEffect vitalsScannedFinished && !uploaded');
            firebase.crashlytics().recordError(e);
          }
        } else {
          cleanUp();
          goBack();
        }
      }
    })();
  }, [results]);

  useEffect(() => {
    const total = 5;
    var data = 0;
    const values = [bpm, rr, systolic, oxygen, stressStatus];
    for (var i of values) {
      data = showData(i) ? data + 1 : data;
    }

    setSlider((data / total) * 100);
    Animated.timing(loaderValue, {
      toValue: slider,
      delay: 0,
      duration: 2000,
      useNativeDriver: false,
    }).start();
  }, [bpm, rr, oxygen, stressStatus, systolic, slider]);

  const init = useCallback(() => {
    if (Platform.OS === 'android') {
      requestCameraPermission((res) => {
        if (res) {
          setGranted(true);
          RppgModule.initCamera('delaunay', '#82E0AA', '#00FF00', true);
          RppgModule.initCore();
          RppgModule.initSocket(REACT_APP_SOCKET_URL);
          const timeout = setTimeout(() => {
            onStart();
          }, 3000);
          setTimeoutId(timeout);
        }
      });
    } else {
      if (Platform.OS === 'ios') {
        RPPGCommon.initAndAskForPermissions((granted) => {
          if (granted) {
            setGranted(true);
            RPPGCommon.configure(REACT_APP_SOCKET_URL);
            RPPGCommon.startVideo();
            const timeout = setTimeout(() => {
              onStart();
            }, 3000);
            setTimeoutId(timeout);
          } else {
            Alert.alert(
              t('vitals.cameraDeniedTitle'),
              t('vitals.cameraDeniedMessage')
            );
          }
        });
      }
    }
  }, []);

  useEffect(() => {
    if (!granted) {
      init();
    }
    return () => {
      subscription.remove();
      if (IS_ANDROID && granted) {
        onStop();
        RppgModule.destroy(() => { });
      }
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
      if (!IS_ANDROID && granted) {
        RPPGCommon.destroy();
      }
    };
  }, [init, granted]);

  const onStart = () => {
    if (Platform.OS === 'android') {
      RppgModule.startRecording(REACT_APP_RPPG_TOKEN);
    } else {
      RPPGCommon.setFaceMeshColor('#82E0AA');
      RPPGCommon.startAnalysis(REACT_APP_RPPG_TOKEN);
    }
  };

  const onStop = () => {
    if (Platform.OS === 'android') {
      RppgModule.stopRecording();
    } else {
      RPPGCommon.stopAnalysis();
    }
  };

  const handleAppStateChange = (nextAppState) => {
    if (nextAppState === 'active') {
      if (!IS_ANDROID) {
        init();
      }
    }
  };

  useEffect(() => {
    const subscription = AppState.addEventListener('change', handleAppStateChange);
    return () => {
      if (subscription) {
        subscription.remove();
      }
    };
  }, []);

  useEffect(() => {
    if (!isFocused && !vitalsScannedFinished) {
      goBack();
    }
  }, [isFocused, vitalsScannedFinished]);

  useEffect(() => {
    function handleListener(e) {
      e.preventDefault();
      Alert.alert(
        t('vitals.exitConfirmTitle'),
        t('vitals.exitConfirmMessage'),
        [
          { text: t('vitals.exitCancel'), style: 'cancel' },
          {
            text: t('vitals.exitDiscard'),
            style: 'destructive',
            onPress: () => {
              cleanUp();
              navigation.dispatch(e.data.action);
            },
          },
        ]
      );
    }
    const listener = navigation.addListener('beforeRemove', handleListener);
    if (listener) {
      setScreenFocusListener(() => listener);
    }
  }, [navigation]);

  return (
    <SafeAreaView style={styles.main_container}>
      <KeepAwake />
      {granted && !IS_ANDROID && <RppgCameraView style={styles.rppg_camera} />}
      {IS_ANDROID && <RppgCameraView style={styles.rppg_camera} />}
      <View style={{ alignItems: 'center', justifyContent: 'center', marginTop: 120 }} />
      <Image resizeMode="contain" source={SquareImage} style={styles.square} />
      <View style={styles.loading_container}>
        <View style={styles.loading}>
          <View style={styles.animated_view_container}>
            <Animated.View style={[styles.animated_view, { width }]} />
          </View>
        </View>
        <View
          style={{ width: wp(300), backgroundColor: colors.transparentColor, marginBottom: 20 }}
        >
          <View style={styles.textBox}>
            <Text style={{ ...font(600, 12, colors.primaryColor1) }}>{status}</Text>
            <Text style={{ ...font(400, 12, colors.primaryColor1), textAlign: 'center' }}>
              Por favor mantente en posición y espera tus resultados.
            </Text>
          </View>
          <PrimaryButton
            title={t('primary_Button.cancel')}
            onPress={() => {
              goBack();
            }}
            buttonStyles={styles.btnStyle}
            textStyles={{ ...font(400, 16, colors.primaryColor1) }}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  btnStyle: {
    backgroundColor: colors.whiteColor,
    borderWidth: 1,
    borderColor: colors.primaryColor1,
  },
  textBox: {
    marginBottom: 40,
    height: hp(60),
    width: '100%',
    backgroundColor: colors.whiteColor,
    alignItems: 'center',
    borderRadius: 5,
  },
  backBtn: {
    backgroundColor: '#F9D4D7',
    position: 'absolute',
    top: 50,
    borderRadius: pixel(5),
    right: 20,
    // zIndex: 1000,
    width: 35,
    height: 35,
    justifyContent: 'center',
    alignItems: 'center',
  },
  main_container: {
    ...common_styles.container,
    justifyContent: 'flex-start',
    flex: 1,
  },
  icons_container: {
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
  },
  animated_view: {
    position: 'absolute',
    backgroundColor: '#8CBB56',
    height: 8,
    left: 0,
    top: 0,
    borderRadius: 100,
  },
  animated_view_container: {
    backgroundColor: '#F2F2F2',
    height: 8,
    borderRadius: 100,
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
  loading: {
    flexDirection: 'row',
    paddingHorizontal: wp(30),
    marginTop: hp(100),
    marginBottom: hp(36),
  },
  loading_container: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flex: 1,
  },
  square: {
    ...common_styles.image,
    width: '100%',
    height: hp(270),
  },
  logo: {
    width: wp(52),
    height: hp(45),
    aspectRatio: 1,
    marginVertical: hp(40),
  },
  rppg_camera: {
    position: 'absolute',
    width: dimens.width,
    height: '100%',
    marginTop: 40,
  },
});

export default Vastmindz;
