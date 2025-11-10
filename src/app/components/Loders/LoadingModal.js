import React from 'react';
import { View, Modal, ActivityIndicator, StyleSheet } from 'react-native';
import { colors } from '../../utils';

const LoadingModal = ({ visible, colorStlye = {} }) => {
  return (
    <Modal transparent animationType="fade" visible={visible} statusBarTranslucent>
      {visible && (
        <View style={[styles.modalContainer, colorStlye]}>
          <View style={styles.overlay}>
            <ActivityIndicator size="large" color={colors.primaryColor1} />
          </View>
        </View>
      )}
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(128, 128, 128, 0.3)',
  },
  overlay: {
    padding: 20,

    borderRadius: 10,
  },
});

export default LoadingModal;
