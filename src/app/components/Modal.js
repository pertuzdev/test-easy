import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// Components
// import Modal from "../modal";

import GenericIcon from './vector_icon/GenericIcon';
import { hp, font } from '../utils';

export default function GenericModalComponentWithCallContainer(props) {
  const {
    isVisible,
    onClose,
    title,
    children,
    containerStyle,
    closeIconBgCol = colors.primaryColor,
  } = props;

  return (
    <Modal isVisible={isVisible} onClose={onClose} keyboardShouldPersistTaps="always">
      <View style={styles.iconContainer}>
        {onClose ? (
          <TouchableOpacity
            onPress={onClose}
            style={[styles.closeIconContainer, { backgroundColor: closeIconBgCol }]}
          >
            <GenericIcon name={'Close'} isMaterialCommunityIcons />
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
