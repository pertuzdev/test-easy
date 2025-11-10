import React, { useEffect, useState, useContext, useRef } from 'react';
import { View, KeyboardAvoidingView, Platform, ActivityIndicator, Text } from 'react-native';
import { colors, font, dimens } from '../../utils';
import Header from '../../components/Chat/header';
import pickFile from './pickFile';
import ViewMediaMessage from './ViewMediaMessage';
import { useIsFocused } from '@react-navigation/native';
import ChatBox from './ChatBox';
import Messages from './Messages';
import ChatScreenMenu from '../../components/Chat/header/ChatScreenMenu';
import { useSelector } from 'react-redux';
import ChangeAvatarView from './changeAvatarView';
import getDoctorName from './getDoctorName';
import Modal from '../../components/GenericModal/modal';
import AppointmentStatus from '../../components/Chat/AppointmentStatus';
import { CallChatContext } from '../../components/CallChatHook/store';
import { fileUploadForAppointment } from '../../services/ScreenAPI/FileUploadApi';
import { notify } from '../../utils/notifications';
import useFireChat from '../../components/CallChatHook/useFireChat';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';
import { useTranslation } from 'react-i18next';

// Blank message appears over chat screen of patient when patient share audio or video file of mp3 or other type in chat.
const supportedFileTypes = [
  'image',
  'media',
  'document',
  'application',
  'video',
  'jpg',
  'png',
  'jpeg',
  'pdf',
  'mp4',
  'MP4',
  'heic',
  'HEIC',
];

function ChatScreen({ route }) {
  const { doctor, historyOnly } = route.params;
  const appointmentId = doctor?.appointmentId;
  const { token } = useSelector((store) => store.loginSignupReducer);
  const { t } = useTranslation();
  const {
    setNewMessage,
    isHidden,
    isIncomingCall,
    callInProgress,
    setAppointmentId,
  } = useContext(CallChatContext);

  const {
    messages,
    sendTextMessage,
    chatOnline,
    newChatMessage,
  } = useFireChat(appointmentId);

  const [messageLoading, setMessageLoading] = useState(false);
  const [doctorStatus, setDoctorStatus] = useState('offline');
  const [first, setFirst] = useState(null);
  const [total, setTotal] = useState(0);
  const [totalFetched, setTotalFetched] = useState(0);
  const [videoFile, setVideoFile] = useState(null);
  const [pdfFile, setPdfFile] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [openedCamera, setOpenedCamera] = useState(false);
  const openCamera = () => setOpenedCamera(true);
  const closeCamera = () => setOpenedCamera(false);
  const isViewMediaMessage = pdfFile || videoFile || imageFile;

  const closeViewMediaMessage = () => {
    setPdfFile(null);
    setVideoFile(null);
    setImageFile(null);
  };

  const isFocused = useIsFocused();

  useEffect(() => {
    if (!isFocused) {
      closeViewMediaMessage();
    }
  }, [isFocused]);

  useEffect(() => {
    if (appointmentId) {
      setFirst(null);
      setTotal(0);
      setTotalFetched(0);
      setAppointmentId(appointmentId);
    }
  }, [appointmentId]);

  const flatListRef = useRef();

  useEffect(() => {
    if (newChatMessage) {
      setNewMessage(newChatMessage);
      scrollToBottom();
    }
  }, [newChatMessage]);

  useEffect(() => {
    if (isIncomingCall || !isHidden) {
      closeViewMediaMessage();
    }
  }, [isIncomingCall, isHidden]);

  function scrollToBottom() {
    if (flatListRef.current) {
      messages?.length > 1 && flatListRef.current.scrollToIndex({ index: 0, animated: true });
    }
  }

  async function uploadFile(file) {
    const file_type = file?.type?.split('/')[0];
    if (file_type) {
      if (!supportedFileTypes.includes(file_type)) {
        return notify({
          title: t('error.title'),
          description: t('error.not_file_type_supported'),
          type: 'error',
        });
      }
      const mediaMessage = {
        file: file.uri,
        file_type,
      };
      try {
        const resFile = await fileUploadForAppointment({
          uri: Platform.OS === 'ios' ? file.uri.replace('file://', '').trim() : file.uri,
          type: file?.type,
          name: file?.name,
          appointmentId,
          token: token,
        });

        mediaMessage.status = 'SENT';
        const fileUpload = resFile?.data?.url;
        sendTextMessage(fileUpload, file_type);
      } catch (error) {
        firebase.crashlytics().log('fileUploadForAppointment() error');
        firebase.crashlytics().recordError(error);
      }
    } else if (file_type !== undefined) {
      notify({
        title: 'Muy pronto',
        description: 'Tipo de archivo aún no admitido',
        type: 'info',
      });
    }
  }

  async function handleFile() {
    const file = await pickFile({
      t,
    });
    // EAS-1660 And EAS-1668
    const isLargeSize = file?.size / (1000 * 1000) > 5;
    if (isLargeSize) {
      alert('El tamaño del archivo no debe superar los 5 MB');
    } else {
      uploadFile(file);
    }
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.whiteColor }}>
      <Modal isVisible={openedCamera} onClose={closeCamera}>
        <View style={{ width: dimens.width, height: dimens.height, backgroundColor: 'yello' }}>
          <ChangeAvatarView closeCamera={closeCamera} onChangeAvatar={uploadFile} title="" />
        </View>
      </Modal>
      {!historyOnly && <AppointmentStatus goBack={() => goBack()} appointmentId={appointmentId} />}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1, backgroundColor: colors.backgroundColor }}
      >
        {/* EAS-1736 */}
        <View style={{ flex: 1 }}>
          <Header
            avatarURL={doctor?.avatar}
            fullName={getDoctorName(doctor)}
            status={'online'}
            doctor={doctor}
          />
          {!historyOnly && <ChatScreenMenu doctor={doctor} />}
          {!chatOnline ? (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
              <ActivityIndicator size="small" color={colors.primaryColor} />
              <Text style={{ ...font(500, 16), marginTop: 5 }}>Conectando...</Text>
            </View>
          ) : (
            <>
              <Messages
                messages={messages}
                messageLoading={messageLoading}
                setImageFile={setImageFile}
                setPdfFile={setPdfFile}
                setVideoFile={setVideoFile}
                onEndReached={() => { }}
                flatListRef={flatListRef}
              />
              {!historyOnly && (
                <ChatBox
                  onSendMessage={sendTextMessage}
                  historyOnly={historyOnly}
                  openCamera={openCamera}
                  handleFile={handleFile}
                  meTyping={() => { }}
                  callInProgress={callInProgress}
                />
              )}
              {!isIncomingCall && !!isViewMediaMessage && (
                <ViewMediaMessage
                  pdfFile={pdfFile}
                  imageFile={imageFile}
                  videoFile={videoFile}
                  onClose={closeViewMediaMessage}
                />
              )}
            </>
          )}
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

export default ChatScreen;
