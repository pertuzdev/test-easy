import React from 'react';
import { View, StyleSheet, SafeAreaView, Platform } from 'react-native';
import Modal from 'react-native-modal';
import { colors, hp, font, pixel } from '../../utils';
import { CloseIconCircle } from '../CommonUseIcon';

function GenericModal({ children, isModalVisible, onClose }) {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Modal isVisible={isModalVisible} coverScreen style={styles.modalStyle} statusBarTranslucent>
        <View style={styles.iconContainer}>
          <CloseIconCircle
            containerStyle={styles.closeIconStyle}
            onPress={onClose}
            iconSize={pixel(24)}
          />
        </View>
        <View style={{ flex: 1 }}>{children}</View>
      </Modal>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  closeIconStyle: {
    backgroundColor: colors.whiteColor,
    height: pixel(34),
    width: pixel(34),
  },
  modalStyle: {
    flex: 1,
    backgroundColor: colors.whiteColor,
    margin: 0,
    marginTop: Platform.OS === 'android' ? hp(90) : hp(120),
    borderTopEndRadius: 12,
    borderTopLeftRadius: 12,
  },
  container: {
    padding: 12,
    flex: 1,
    paddingTop: 10,
    borderTopEndRadius: 30,
    borderTopLeftRadius: 30,
    flexDirection: 'column',
    backgroundColor: '#FFF',
  },
  titleModal: {
    textAlign: 'center',
    paddingVertical: hp(15),
    marginTop: hp(10),
    borderBottomColor: '#ccc',
    borderBottomWidth: 1,
    ...font(600, 18),
  },
  closeIcon: {
    color: colors.primaryColor1,
  },
  iconContainer: {
    alignItems: 'flex-end',
    margin: 20,
    marginBottom: 40,
    marginTop: hp(-50),
  },
});

export default GenericModal;
