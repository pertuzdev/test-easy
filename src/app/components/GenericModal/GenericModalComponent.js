import React, { useContext, useEffect } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// Components
import { hp, font, pixel, colors, dimens } from '../../utils';
import Modal from './modal';
import { CloseIconCircle } from '../CommonUseIcon';
import { CallChatContext } from '../CallChatHook/store';

// Utils

export default function GenericModalComponentWithCallContainer(props) {
  const {
    isVisible,
    onClose,
    title,
    children,
    containerStyle,
    closeIconBgCol = colors.primaryColor1,
    containerBox = {},
  } = props;

  const { isIncomingCall } = useContext(CallChatContext);
  useEffect(() => {
    if (isIncomingCall) {
      if (typeof onClose === 'function') {
        onClose();
      }
    }
  }, [isIncomingCall]);

  return (
    <Modal isVisible={isVisible} onClose={onClose} keyboardShouldPersistTaps="always">
      <View style={containerBox}>
        <View style={styles.iconContainer}>
          {onClose ? (
            <TouchableOpacity onPress={onClose} style={[styles.closeIconContainer]}>
              <CloseIconCircle
                containerStyle={styles.closeCircleIcon}
                onPress={onClose}
                iconSize={pixel(24)}
              />
            </TouchableOpacity>
          ) : null}
        </View>
        <View style={[styles.container, containerStyle]}>
          {title && <Text style={styles.titleModal}>{title}</Text>}
          {children}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  closeCircleIcon: {
    backgroundColor: colors.whiteColor,
    height: pixel(34),
    width: pixel(34),
  },
  container: {
    padding: 12,
    flex: 1,
    paddingTop: 10,
    borderTopEndRadius: 30,
    borderTopLeftRadius: 30,
    flexDirection: 'column',
    backgroundColor: '#FFF',
    width: dimens.width,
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
    marginTop: 50,
    display: 'flex',
    justifyContent: 'flex-start',
    width: dimens.width,
    alignItems: 'flex-end',
    paddingRight: 20,
    marginBottom: 7,
  },
  closeIconContainer: {
    borderRadius: 5,
    padding: 5,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
