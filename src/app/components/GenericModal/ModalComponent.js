import React from 'react';

// Components
import ReactNativeModal from 'react-native-modal';

export default function ModalComponent({
  isVisible = false,
  onClose = () => { },
  children,
  keyboardShouldPersistTaps = false,
}) {
  return (
    <ReactNativeModal
      avoidKeyboard
      animationIn="slideInUp"
      animationOut="fadeOut"
      isVisible={isVisible}
      animationInTiming={300}
      animationOutTiming={200}
      onBackButtonPress={onClose}
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        margin: 0,
      }}
      keyboardShouldPersistTaps={keyboardShouldPersistTaps}
    >
      {children}
    </ReactNativeModal>
  );
}
