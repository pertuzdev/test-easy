import React, { useEffect, useMemo, useRef, useState } from 'react';
import { checkMultiple, openSettings, PERMISSIONS, request, RESULTS } from 'react-native-permissions';
import { View, SafeAreaView, StyleSheet, Text, ScrollView, ImageBackground, Platform, TouchableOpacity, AppState } from 'react-native';
import CommonHeader from '../CommonHeader';
import { colors, hp, wp, font, pixel } from '../../utils';
import PrimaryButton from '../PrimaryButton';
import LottieView from 'lottie-react-native';
import { LoadingCircle } from '../../../assets';
import { useSelector } from 'react-redux';
import PropTypes from 'prop-types';
import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';
import { useTranslation } from 'react-i18next';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { notify } from '../../utils/notifications';
import analytics from '@react-native-firebase/analytics';
import { navigate } from '../../navigation/RouterServices';
import { CloseIconCircle } from '../CommonUseIcon';
import ModalComponent from '../GenericModal/ModalComponent';
import { Image } from 'react-native';
import { Especialist } from '../../../assets/image';

function ConsultasMedicas({
  headerTitle,
  innerTitle,
  innerDesc,
  belowDesc,
  belowTitle,
  onPressCancel,
  doctor,
  loading = false,
}) {
  const ref = useRef(null);
  const { t } = useTranslation();
  const { imageUrl, fullObject } = useSelector((store) => store.dashboardReducer);
  const [wentToSettings, setWentToSettings] = useState(false);
  const [permissionsState, setPermissionsState] = useState({
    isCheckingPermissions: true,
    allPermissionsGranted: false,
    videoIsChecked: false,
    audioIsChecked: false,
  });
  const [requireCamera, setRequireCamera] = useState({
    require: false,
    toConfig: false,
    retry: false,
    granted: false,
  });
  const [requireMicrophone, setRequireMicrophone] = useState({
    require: false,
    toConfig: false,
    retry: false,
    granted: false,
  });
  const [audioVideoTest, setAudioVideoTest] = useState({
    show: false,
    audioResponse: 'not_response',
    videoResponse: 'not_response',
  });
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isButtonAppointmentVisible, setIsButtonAppointmentVisible] = useState(false);

  const checkAndroidPermissions = async () => {
    try {
      setPermissionsState((prev) => ({ ...prev, isCheckingPermissions: true }));
      const statuses = await checkMultiple([
        PERMISSIONS.ANDROID.CAMERA,
        PERMISSIONS.ANDROID.RECORD_AUDIO,
      ]);
      await validatePermission(statuses[PERMISSIONS.ANDROID.CAMERA], setRequireCamera);
      await validatePermission(statuses[PERMISSIONS.ANDROID.RECORD_AUDIO], setRequireMicrophone);
    } catch (error) {
      firebase.crashlytics().log('Error getting android permissions');
      firebase.crashlytics().recordError(error);
    } finally {
      setPermissionsState((prev) => ({ ...prev, isCheckingPermissions: false }));
    }
  };

  const validatePermission = async (status = '', setStatus = () => { }) => {
    switch (status) {
      case RESULTS.DENIED:
        setStatus({
          require: true,
          toConfig: false,
          retry: true,
          granted: false,
        });
        break;
      case RESULTS.GRANTED:
        setStatus({
          require: false,
          toConfig: false,
          retry: false,
          granted: true,
        });
        break;
      default:
        setStatus({
          require: true,
          toConfig: true,
          retry: false,
          granted: false,
        });
        break;
    }
  };

  const checkIosPermissions = async () => {
    try {
      setPermissionsState((prev) => ({ ...prev, isCheckingPermissions: true }));
      const statuses = await checkMultiple([
        PERMISSIONS.IOS.CAMERA,
        PERMISSIONS.IOS.MICROPHONE,
      ]);
      await validatePermission(statuses[PERMISSIONS.IOS.CAMERA], setRequireCamera);
      await validatePermission(statuses[PERMISSIONS.IOS.MICROPHONE], setRequireMicrophone);
    } catch (error) {
      firebase.crashlytics().log('Error getting ios permissions');
      firebase.crashlytics().recordError(error);
    } finally {
      setPermissionsState((prev) => ({ ...prev, isCheckingPermissions: false }));
    }
  };

  const requestPermissionByName = async (permission = '', setStatus = () => { }) => {
    try {
      const permissionResult = await request(permission);
      await validatePermission(permissionResult, setStatus);
    } catch (error) {
      firebase.crashlytics().log('Error requesting android permissions');
      firebase.crashlytics().recordError(error);
    }
  };

  const goToSettings = () => {
    try {
      openSettings();
      setWentToSettings(true);
    } catch (error) {
      firebase.crashlytics().log('Error opening the settings app');
      firebase.crashlytics().recordError(error);
    }
  };

  const getPermissionMessage = (permission) => {
    if (permission.toConfig) { return t('medical_appointment.go_to_config'); }
    if (permission.retry) { return t('medical_appointment.grant_permission'); }
    if (permission.granted) { return t('medical_appointment.granted_permission'); }
    if (!permission.require) { return null; }
    return null;
  };

  const getInnerTitleMessage = (permissionsState, audioVideoTest) => {
    if (permissionsState.isCheckingPermissions) { return t('medical_appointment.looking_permissions'); }
    if (audioVideoTest.show && audioVideoTest.videoResponse === 'not_response') { return t('medical_appointment.is_camera_ok'); }
    return innerTitle;
  };

  const microphonePermissionMessage = useMemo(() => getPermissionMessage(requireMicrophone), [requireMicrophone]);
  const cameraPermissionMessage = useMemo(() => getPermissionMessage(requireCamera), [requireCamera]);
  const innerTitleMessage = useMemo(() => getInnerTitleMessage(permissionsState, audioVideoTest), [permissionsState, audioVideoTest]);

  const checkPermissions = () => {
    if (Platform.OS === 'android') {
      checkAndroidPermissions();
    } else {
      checkIosPermissions();
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      checkPermissions();
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState) => {
      if (nextAppState === 'active' && wentToSettings) {
        setWentToSettings(false);
        checkPermissions();
      }
    });

    return () => subscription.remove();
  }, [wentToSettings]);

  useEffect(() => {
    const navigateToChat = () => {
      if (!permissionsState.isCheckingPermissions) {
        if (doctor?.appointmentId) {
          if (permissionsState.allPermissionsGranted) {
            navigate('ChatScreen', { doctor });
          } else {
            setIsModalVisible(true);
            setIsButtonAppointmentVisible(true);
          }
        }
      }
    };

    navigateToChat();

  }, [doctor, permissionsState]);

  useEffect(() => {
    if (requireCamera.granted && requireMicrophone.granted) {
      setPermissionsState((prev) => {
        return {
          ...prev,
          allPermissionsGranted: true,
        };
      });
    }
  }, [requireCamera, requireMicrophone]);

  const downloadLargeFile = async () => {
    const url = 'https://vonageapi.statuspage.io/';

    const timeoutPromise = new Promise((_, reject) =>
      setTimeout(() => reject(new Error('Descarga excedió el tiempo límite de 2 segundos')), 2000)
    );

    try {
      const response = await Promise.race([fetch(url), timeoutPromise]);

      if (!response.ok) { throw new Error('Error en la descarga'); }
    } catch (error) {
      notify({
        title: 'Información',
        description: 'Asegúrate de tener una conexión estable antes de entrar a una videollamada',
        type: 'info',
        position: 'top',
      });
      analytics().logEvent('connection_instable', {
        description: 'Internet is not stable',
      });
    }
  };

  useEffect(() => {
    downloadLargeFile();
  }, []);

  const checkAudioVideoResponse = (userResponse = 'not_response') => {
    if (!permissionsState.videoIsChecked) {
      setAudioVideoTest(prev => ({
        ...prev,
        videoResponse: userResponse,
      }));
      setPermissionsState(prev => ({
        ...prev,
        videoIsChecked: true,
      }));
    } else if (!permissionsState.audioIsChecked) {
      setAudioVideoTest(prev => ({
        ...prev,
        audioResponse: userResponse,
      }));
      setPermissionsState(prev => ({
        ...prev,
        audioIsChecked: true,
      }));
    }
  };

  const actionsForAudioVideoTest = (audioVideoTest, setAudioVideoTest) => {
    if (!audioVideoTest.show) {
      return (
        <TouchableOpacity
          style={{
            flex: 1,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 10,
          }}
          onPress={() => setAudioVideoTest((prev) => ({
            ...prev,
            show: 'true',
          }))}
        >
          <MaterialCommunityIcons name="video-check" size={24} color={colors.primaryColor1} />
          <Text style={[{ ...font(600, 14, colors.primaryColor1) }]}>{t('medical_appointment.test_audio_video')}</Text>
        </TouchableOpacity>
      );
    } else {
      return (
        <View style={{
          flexDirection: 'row',
          gap: 30,
          alignItems: 'center',
        }}>
          <TouchableOpacity
            style={styles.roundedButton}
            onPress={() => checkAudioVideoResponse('good')}
          >
            <MaterialCommunityIcons name="check" size={24} color={colors.accentColor} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.roundedButton}
            onPress={() => checkAudioVideoResponse('bad')}
          >
            <MaterialCommunityIcons name="close" size={24} color={colors.cancelPrimaryColor} />
          </TouchableOpacity>
        </View>
      );
    }
  };

  return (
    <ImageBackground source={imageUrl} style={{ flex: 1 }} resizeMode="cover">
      <SafeAreaView style={styles.container}>
        <CommonHeader
          title={headerTitle}
          showBack={true}
          centerTitleColor={{ color: fullObject?.titleColor }}
        />
        <ScrollView contentContainerStyle={styles.scrollStyle} showsVerticalScrollIndicator={false}>
          <View style={styles.iconBox}>
            {audioVideoTest.show ? (
              <></>
            ) : (
              <LottieView
                ref={ref}
                loop={true}
                autoPlay={true}
                source={LoadingCircle}
                style={{
                  width: wp(145),
                  height: hp(145),
                  margin: 10,
                }}
              />
            )}
          </View>
          <View style={[styles.titleDescBox, { marginVertical: 30 }]}>
            <Text style={[styles.innerTitleTextStyle, { color: fullObject?.titleColor }]}>
              {innerTitleMessage}
            </Text>
            <Text style={[styles.innerTitleTextStyleDesc, { color: fullObject?.titleColor }]}>
              {innerDesc}
            </Text>
          </View>
          <View style={{
            flex: 1,
            gap: 20,
            flexDirection: 'column',
          }}>
            <>
              <TouchableOpacity
                style={{
                  flex: 1,
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 10,
                }}
                onPress={() =>
                  requireMicrophone.toConfig ?
                    goToSettings() :
                    requestPermissionByName(
                      Platform.OS === 'ios' ? PERMISSIONS.IOS.MICROPHONE : PERMISSIONS.ANDROID.RECORD_AUDIO,
                      setRequireMicrophone
                    )
                }
              >
                <FontAwesome name="microphone" iconStyle="solid" size={14} color={colors.primaryColor1} />
                {permissionsState.isCheckingPermissions && (
                  <>
                    <Text style={[{ ...font(600, 14, colors.primaryColor1) }]}>{t('medical_appointment.verify_microphone')}</Text>
                    <LottieView
                      ref={ref}
                      loop={true}
                      autoPlay={true}
                      source={LoadingCircle}
                      style={{
                        width: pixel(14),
                        height: pixel(14),
                      }}
                    />
                  </>
                )}
                {microphonePermissionMessage && (
                  <Text style={[{ ...font(600, 14, colors.primaryColor1) }]}>{microphonePermissionMessage}</Text>
                )}
                {!permissionsState.isCheckingPermissions && (
                  requireMicrophone.granted ? (
                    <FontAwesome name="check-circle" iconStyle="solid" size={14} color={colors.accentColor} />
                  ) : (
                    <FontAwesome name="exclamation-circle" iconStyle="solid" size={14} color={colors.cancelSecondaryColor} />
                  )
                )}
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  flex: 1,
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 10,
                }}
                onPress={() =>
                  requireCamera.toConfig ?
                    goToSettings() :
                    requestPermissionByName(
                      Platform.OS === 'ios' ? PERMISSIONS.IOS.CAMERA : PERMISSIONS.ANDROID.CAMERA,
                      setRequireCamera
                    )
                }
              >
                <FontAwesome name="camera" iconStyle="solid" size={14} color={colors.primaryColor1} />
                {permissionsState.isCheckingPermissions && (
                  <>
                    <Text style={[{ ...font(600, 14, colors.primaryColor1) }]}>{t('medical_appointment.verify_camera')}</Text>
                    <LottieView
                      ref={ref}
                      loop={true}
                      autoPlay={true}
                      source={LoadingCircle}
                      style={{
                        width: pixel(14),
                        height: pixel(14),
                      }}
                    />
                  </>
                )}
                {cameraPermissionMessage && (
                  <Text style={[{ ...font(600, 14, colors.primaryColor1) }]}>{cameraPermissionMessage}</Text>
                )}
                {!permissionsState.isCheckingPermissions && (
                  requireCamera.granted ? (
                    <FontAwesome name="check-circle" iconStyle="solid" size={14} color={colors.accentColor} />
                  ) : (
                    <FontAwesome name="exclamation-circle" iconStyle="solid" size={14} color={colors.cancelSecondaryColor} />
                  )
                )}
              </TouchableOpacity>
            </>
          </View>
          <View style={[styles.titleDescBox, { marginHorizontal: 60, marginVertical: 30 }]}>
            <Text
              style={[
                styles.innerTitleTextStyle,
                { ...font(600, 14, colors.primaryColor1) },
                { color: fullObject?.titleColor },
              ]}
            >
              {belowTitle}
            </Text>
            <Text
              style={[
                styles.innerTitleTextStyleDesc,
                { ...font(400, 14, colors.primaryColor1) },
                { color: fullObject?.titleColor },
              ]}
            >
              {belowDesc}
            </Text>
          </View>
          {isButtonAppointmentVisible && (
            <PrimaryButton
              title={t('medical_appointment.go_to_appointment')}
              buttonStyles={[
                styles.buttonStyles,
              ]}
              loading={loading}
              textStyles={styles.textStyles}
              onPress={() => navigate('ChatScreen', { doctor })}
            />
          )}
          <PrimaryButton
            title="Cancelar"
            buttonStyles={[
              styles.buttonStyles,
              {
                backgroundColor: colors.backgroundColor,
                borderColor: colors.primaryColor1,
              },
            ]}
            loading={loading}
            textStyles={styles.textStyles}
            onPress={onPressCancel}
          />
        </ScrollView>
        <ModalComponent isVisible={isModalVisible}>
          <View style={styles.modalContainerInner}>
            <CloseIconCircle
              iconSize={24}
              containerStyle={{ alignSelf: 'flex-end' }}
              onPress={() => {
                setIsModalVisible(false);
              }}
            />
            <Image source={Especialist} style={{ height: 100, width: 110 }} />
            <Text style={{ ...font(600, 14, colors.primaryColor1) }}>
              {t('medical_appointment.heading_modal')}
            </Text>
            <Text
              numberOfLines={3}
              style={{ ...font(600, 14, colors.primaryColor1), textAlign: 'center' }}
            >
              {t('medical_appointment.message_modal')}
            </Text>
            <PrimaryButton
              title={t('medical_appointment.go_to_appointment')}
              buttonStyles={[
                styles.buttonStyles,
              ]}
              loading={loading}
              textStyles={styles.textStyles}
              onPress={() => {
                setIsModalVisible(false);
                navigate('ChatScreen', { doctor });
              }}
            />
          </View>
        </ModalComponent>
      </SafeAreaView >
    </ImageBackground >
  );
}

export default ConsultasMedicas;

ConsultasMedicas.propTypes = {
  headerTitle: PropTypes.string.isRequired,
  innerTitle: PropTypes.string.isRequired,
  innerDesc: PropTypes.string.isRequired,
  belowDesc: PropTypes.string.isRequired,
  belowTitle: PropTypes.string.isRequired,
  onPressCancel: PropTypes.func.isRequired,
  doctor: PropTypes.object.isRequired,
  loading: PropTypes.bool,
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingTop: hp(40),
  },
  scrollStyle: {
    alignItems: 'center',
    paddingBottom: 140,
  },
  modalContainerInner: {
    backgroundColor: colors.whiteColor,
    paddingVertical: hp(20),
    paddingHorizontal: wp(36),
    marginHorizontal: wp(30),
    alignItems: 'center',
    gap: 12,
    width: '90%',
    borderRadius: 12,
  },
  buttonStyles: {
    backgroundColor: colors.mainColor,
    borderColor: colors.mainColor,
    borderWidth: 0.5,
    borderRadius: 10,
    height: hp(45),
    width: wp(328),
    marginTop: hp(20),
  },
  textStyles: {
    ...font(400, 16, colors.primaryColor1),
  },
  roundedButton: {
    borderWidth: 1,
    borderColor: colors.primaryColor1,
    padding: 5,
    borderRadius: 100,
    backgroundColor: colors.blueLight,
  },
  iconBox: {
    marginTop: 40,
    marginBottom: 20,
  },
  titleDescBox: {
    marginHorizontal: 50,
    alignItems: 'center',
  },
  innerTitleTextStyle: {
    ...font(600, 16, colors.primaryColor1),
    textAlign: 'center',
    marginBottom: 10,
    // lineHeight: 15,
  },
  innerTitleTextStyleDesc: {
    ...font(600, 28, colors.primaryColor1),
    textAlign: 'center',
  },
});
