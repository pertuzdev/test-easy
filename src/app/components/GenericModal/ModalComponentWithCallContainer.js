import React, { useContext, useEffect } from 'react';

// Components
import ReactNativeModal from 'react-native-modal';
import { CallChatContext } from '../CallChatHook/store';

// making avoidKeyboard prop so can handle by component
export default function ModalComponentWithCallContainer({
  isVisible = false,
  onClose,
  children,
  keyboardShouldPersistTaps = false,
  containerStyle = {},
  avoidKeyboard = true,
}) {
  const { isIncomingCall } = useContext(CallChatContext);
  useEffect(() => {
    if (isIncomingCall) {
      if (typeof onClose === 'function') {
        onClose();
      }
    }
  }, [isIncomingCall]);
  return (
    <ReactNativeModal
      avoidKeyboard={avoidKeyboard}
      animationIn="slideInUp"
      animationOut="fadeOut"
      isVisible={isVisible}
      animationInTiming={300}
      animationOutTiming={200}
      onBackButtonPress={onClose}
      style={{
        justifyContent: 'flex-end',
        alignItems: 'center',
        margin: 0,
        marginTop: 30,
        ...containerStyle,
      }}
      keyboardShouldPersistTaps={keyboardShouldPersistTaps}
    >
      {children}
    </ReactNativeModal>
  );
}
