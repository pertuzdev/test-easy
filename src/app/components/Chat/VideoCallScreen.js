import React, { useEffect, useMemo, useRef, useState } from 'react';
import { View, TouchableOpacity, StyleSheet, Text, AppState, Keyboard } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Foundation from 'react-native-vector-icons/Foundation';
import PrimaryLoading from '../CallChatHook/PrimaryLoading';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { OTSession } from 'opentok-react-native';
import { ActivityIndicator } from 'react-native';
import KeepAwake from 'react-native-keep-awake';
import { pixel, font, IS_ANDROID } from '../../utils';
import PatientVideo from './PatientVideo';
import DoctorVideo from './DoctorVideo';
import {
  REACT_APP_NODE_ENV,
  REACT_APP_VONAGE_API_KEY_PROD,
  REACT_APP_VONAGE_API_KEY_DEV,
} from '@env';
import { useTranslation } from 'react-i18next';

const NODE_ENV = REACT_APP_NODE_ENV;
let apiKey;
if (NODE_ENV === 'production') {
  apiKey = REACT_APP_VONAGE_API_KEY_PROD;
} else {
  apiKey = REACT_APP_VONAGE_API_KEY_DEV;
}

let DISCONNECT_CALL_TIME_OUT;
let DISMISS_KEYBOARD;
function VideoCallScreen({
  hideVideoCallScreen,
  isHidden,
  disconnectCall,
  messagesCount,
  doctor,
  onCloseCall,
}) {
  const { t } = useTranslation();
  const [audioMute, setAudioMute] = useState(false);
  const [videoMute, setVideoMute] = useState(false);
  const [videoLoading, setVideoLoading] = useState(true);
  const [subscriberVideoMute, setSubscriberVideoMute] = useState(false);
  const [audioLevel, setAudioLevel] = useState(false);
  const [switchCamera, setSwitchCamera] = useState('front');
  const [background, setBackground] = useState(false);
  const [videoUnMountState, setVideoUnMountState] = useState(false);
  const [audioUnMountState, setAudioUnMountState] = useState(false);
  const [token] = useState(doctor?.token);
  const session = useRef(null);
  const vonageSessionId = doctor?.vonageSessionId;

  useEffect(() => {
    // Dismiss keyboard when video call screen is active EAS-962
    clearInterval(DISMISS_KEYBOARD);
    if (!isHidden) {
      DISMISS_KEYBOARD = setInterval(() => {
        Keyboard.dismiss();
      }, 3000);
    }
    return () => clearInterval(DISMISS_KEYBOARD);
  }, [isHidden]);

  const [appState, setAppState] = useState('active');

  useEffect(() => {
    const subscription = AppState.addEventListener('change', setAppState);

    return () => {
      subscription.remove();
    };
  }, []);

  function handleSwitchCamera() {
    setSwitchCamera((switchCamera) => (switchCamera === 'front' ? 'back' : 'front'));
  }

  useEffect(() => {
    if (appState === 'active') {
      setVideoMute(videoUnMountState);
      setAudioMute(audioUnMountState);
      if (background && IS_ANDROID) {
        handleSwitchCamera();
        setTimeout(() => {
          handleSwitchCamera();
        }, 500);
        setBackground(false);
      }
    } else if (appState === 'background') {
      setVideoUnMountState(videoMute);
      setAudioUnMountState(audioMute);
      setBackground(true);
      setVideoMute(true);
      setAudioMute(true);
    }
  }, [appState]);

  const credentials = {
    apiKey,
    sessionId: vonageSessionId,
    token,
  };
  useEffect(() => {
    DISCONNECT_CALL_TIME_OUT = setTimeout(() => {
      disconnectCall();
    }, 30000);
    return () => {
      clearTimeout(DISCONNECT_CALL_TIME_OUT);
    };
  }, []);

  const sessionEventHandlers = useMemo(
    () => ({
      streamCreated: () => {
        clearTimeout(DISCONNECT_CALL_TIME_OUT);
        setVideoLoading(false);
      },
      streamDestroyed: disconnectCall,
      sessionDisconnected: disconnectCall,
      connectionCreated: () => { },
      connectionDestroyed: disconnectCall,
    }),
    [disconnectCall]
  );

  const OTSubscriberEventHandler = useMemo(
    () => ({
      audioLevel: (event) => {
        setAudioLevel(event.audioLevel > 0);
      },
      videoEnabled: () => {
        setSubscriberVideoMute(true);
      },
      videoDisabled: () => {
        setSubscriberVideoMute(false);
      },
    }),
    []
  );

  const sessionOptions = {
    androidOnTop: 'publisher',
    androidZOrder: 'mediaOverlay',
    useTextureViews: true,
  };

  if (!token) { return <PrimaryLoading loading={true} text={'Unirse a una llamada, por favor espere...'} />; }

  return (
    <OTSession
      {...credentials}
      ref={session}
      eventHandlers={sessionEventHandlers}
      options={IS_ANDROID ? sessionOptions : null}
      style={[
        styles.OTSessionContainer,
        {
          height: isHidden ? 0 : '100%',
          zIndex: isHidden ? -1 : 1,
          overflow: 'hidden',
        },
      ]}
    >
      <KeepAwake />
      <View style={{ flex: 1, backgroundColor: '#000' }}>
        <View style={{ flex: 1, justifyContent: 'center' }}>
          <View style={styles.subscriberContainer}>
            {videoLoading && (
              <View style={styles.videoLoading}>
                <ActivityIndicator color="#fff" />
                <Text style={{ marginTop: 5, ...font(500, 14, '#fff') }}>{t('videoCall.loading_call')}</Text>
              </View>
            )}
            <DoctorVideo eventHandlers={OTSubscriberEventHandler} />
            <View style={styles.subscriberUtilityContainer}>
              <View style={styles.subscriberUtility}>
                {subscriberVideoMute ? (
                  <MaterialIcons name="videocam" size={40} color="#fff" />
                ) : (
                  <MaterialIcons name="videocam-off" size={40} color="#fff" />
                )}
                {audioLevel ? (
                  <MaterialIcons name="mic" size={40} color="#fff" style={{ marginLeft: 10 }} />
                ) : (
                  <MaterialIcons name="mic-off" size={40} color="#fff" />
                )}
              </View>
            </View>

            <Text style={styles.name}>{doctor?.name}</Text>
          </View>
          <View style={styles.subscriber}>
            <PatientVideo audioMute={audioMute} videoMute={videoMute} switchCamera={switchCamera} />
            <View style={styles.utilityIconsSubscriberContainer}>
              <View style={styles.utilityIconsSubscriber}>
                <IconSubscriber onPress={() => setVideoMute(!videoMute)}>
                  {videoMute ? (
                    <MaterialIcons name="videocam-off" size={14} color="#fff" />
                  ) : (
                    <MaterialIcons name="videocam" size={14} color="#fff" />
                  )}
                </IconSubscriber>
                <IconSubscriber onPress={() => setAudioMute(!audioMute)}>
                  {audioMute ? (
                    <MaterialIcons name="mic-off" size={14} color="#fff" />
                  ) : (
                    <MaterialIcons name="mic" size={14} color="#fff" />
                  )}
                </IconSubscriber>
              </View>
            </View>
          </View>
          <View style={{ width: '100%' }}>
            <View style={styles.utilityIcons}>
              <Icon onPress={() => setVideoMute(!videoMute)}>
                {videoMute ? (
                  <MaterialIcons name="videocam-off" size={24} color="#fff" />
                ) : (
                  <MaterialIcons name="videocam" size={24} color="#fff" />
                )}
              </Icon>
              <Icon onPress={() => setAudioMute(!audioMute)}>
                {audioMute ? (
                  <MaterialIcons name="mic-off" size={24} color="#fff" />
                ) : (
                  <MaterialIcons name="mic" size={24} color="#fff" />
                )}
              </Icon>
              <Icon onPress={handleSwitchCamera}>
                <Ionicons name="camera-reverse-outline" size={24} color="#fff" />
              </Icon>
              <Icon onPress={hideVideoCallScreen}>
                <MaterialIcons name="chat" size={24} color="#fff" />
                {messagesCount ? (
                  <View style={styles.messageCount}>
                    <Text style={font(600, 10, '#fff')}>{messagesCount}</Text>
                  </View>
                ) : null}
              </Icon>
              <Icon onPress={onCloseCall}>
                <Foundation name="arrows-compress" size={20} color="#fff" />
              </Icon>
              <Icon
                backgroundColor="red"
                onPress={() => {
                  disconnectCall();
                }}
              >
                <MaterialIcons name="call-end" size={24} color="#fff" />
              </Icon>
            </View>
          </View>
        </View>
      </View>
    </OTSession>
  );
}
export default VideoCallScreen;

function Icon({ children, onPress, backgroundColor = 'rgba(0,0,0,0.5)' }) {
  return (
    <TouchableOpacity onPress={onPress} style={[styles.utilityIcon, { backgroundColor }]}>
      {children}
    </TouchableOpacity>
  );
}
function IconSubscriber({ children }) {
  return <View style={styles.utilityIconSubscriber}>{children}</View>;
}

const styles = StyleSheet.create({
  videoLoading: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: 0,
  },
  subscriberUtilityContainer: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  subscriberUtility: {
    flexDirection: 'row',
    position: 'absolute',
    left: 10,
    bottom: 5,
  },
  subscriberContainer: {
    flex: 1,
    marginBottom: 20,
    justifyContent: 'center',
  },
  name: {
    ...font(600, 10, '#fff'),
    position: 'absolute',
    padding: 5,
    bottom: 5,
    right: 5,
  },
  OTSessionContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    flex: 1,
  },
  messageCount: {
    minWidth: pixel(15),
    minHeight: pixel(15),
    position: 'absolute',
    top: -5,
    borderRadius: pixel(15),
    right: -4,
    backgroundColor: '#DE0303',
    justifyContent: 'center',
    alignItems: 'center',
    padding: pixel(2),
  },
  loading: {
    flex: 1,
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: '100%',
    zIndex: 1000,
  },
  utilityIcon: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 40,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  utilityIconSubscriber: {
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 40,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  utilityIconsSubscriberContainer: {
    position: 'absolute',
    width: '100%',
    bottom: 0,
  },
  utilityIcons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginVertical: 30,
    marginHorizontal: 10,
  },
  utilityIconsSubscriber: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginVertical: 10,
  },
  subscriber: {
    width: 120,
    height: 140,
    borderRadius: 10,
    overflow: 'hidden',
  },
  publisherContainer: {
    width: '100%',
    height: '100%',
    flex: 1,
  },
});
