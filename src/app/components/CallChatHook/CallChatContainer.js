import React, { Suspense } from 'react';
import { CallChatContext } from './store';
import useChatCall from './useChatCall';
import IncomingCallModal from '../../screens/AppointmentCall/IncomingCallModal';
const VideoCallScreen = React.lazy(() => import('../Chat/VideoCallScreen'));
import FloatingVideoButton from '../Chat/floatingVideoButton';
import useFireChatApp from './useFireChatApp';
import { Text } from 'react-native';
import { useTranslation } from 'react-i18next';

function CallChatContainer({
  children,
}) {
  const { t } = useTranslation();
  const {
    isIncomingCall,
    doctor,
    callInProgress,
    isHidden,
    messagesCount,
    vonageSessionId,
    callStatus,
    chatClientStatus,
    onCloseCall,
    setNewMessage,
    onOpenCall,
    rejectCall,
    acceptCall,
    setCallStatus,
    disconnectCall,
    hideVideoCallScreen,
    setIsIncomingCall,
    setDoctor,
    setAppointmentId,
  } = useChatCall();

  const { isInit, chatApp, chatDatabase } = useFireChatApp();

  const contextValue = React.useMemo(() => ({
    isIncomingCall,
    chatClientStatus,
    callStatus,
    callInProgress,
    isHidden,
    isInit,
    chatApp,
    chatDatabase,
    setCallStatus,
    setNewMessage,
    setIsIncomingCall,
    setDoctor,
    setAppointmentId,
  }), [
    isIncomingCall,
    chatClientStatus,
    callStatus,
    callInProgress,
    isHidden,
    isInit,
    chatApp,
    chatDatabase,
    setCallStatus,
    setNewMessage,
    setIsIncomingCall,
    setDoctor,
    setAppointmentId,
  ]);

  return (
    <CallChatContext.Provider value={contextValue}>
      {children}

      {isIncomingCall && (
        <IncomingCallModal
          doctor={doctor}
          isVisible={isIncomingCall}
          accept={acceptCall}
          reject={rejectCall}
        />
      )}
      {vonageSessionId && callInProgress && (
        <Suspense fallback={<Text>{t('videoCall.loading')}</Text>}>
          <VideoCallScreen
            isHidden={isHidden}
            hideVideoCallScreen={hideVideoCallScreen}
            messagesCount={messagesCount}
            disconnectCall={disconnectCall}
            doctor={doctor}
            onCloseCall={onCloseCall}
          />
        </Suspense>
      )}
      {isHidden && callInProgress && <FloatingVideoButton onOpenCall={onOpenCall} />}
    </CallChatContext.Provider>
  );
}

export default CallChatContainer;
