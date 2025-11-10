import React, { useContext, useEffect } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// Components
import Modal from '../modal'; //TODO
import AntDesign from 'react-native-vector-icons/AntDesign';
import { colors, dimens, hp, font } from '../../utils';
import { verticalScale } from 'react-native-size-matters';
import { CallChatContext } from '../CallChatHook/store';

export default function GenericModalComponentWithCallContainer(props) {
  const {
    isVisible,
    onClose,
    title,
    children,
    containerStyle,
    closeIconBgCol = colors.primaryColor,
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
      <View style={styles.iconContainer}>
        {onClose ? (
          <TouchableOpacity
            onPress={onClose}
            style={[styles.closeIconContainer, { backgroundColor: closeIconBgCol }]}
          >
            <AntDesign size={verticalScale(17)} name="close" style={styles.closeIcon} />
          </TouchableOpacity>
        ) : null}
      </View>
      <View style={[styles.container, containerStyle]}>
        {title && <Text style={styles.titleModal}>{title}</Text>}
        {children}
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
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
    display: 'flex',
    justifyContent: 'flex-start',
    width: dimens.width,
    alignItems: 'flex-start',
    paddingLeft: 30,
    marginBottom: 10,
  },
  closeIconContainer: {
    borderRadius: 5,
    padding: 5,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
