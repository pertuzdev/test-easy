import { StyleSheet, View } from 'react-native';
import React from 'react';
import RBSheet from 'react-native-raw-bottom-sheet';
import { colors, hp } from '../utils';

export default function RBsheetContainer({
  rbsheetRef,
  height = 300,
  containerStyles = {},
  children,
  closeOnPressBack = true,
}) {
  return (
    <RBSheet
      ref={rbsheetRef}
      height={hp(height)}
      closeOnPressMask={false}
      customStyles={customStyles}
      closeOnPressBack={closeOnPressBack}
    >
      <View style={containerStyles}>{children}</View>
    </RBSheet>
  );
}

const customStyles = {
  wrapper: {
    backgroundColor: (93, 108, 112),
  },
  container: {
    borderTopRightRadius: 12,
    borderTopLeftRadius: 12,
  },
  draggableIcon: {
    backgroundColor: colors.whiteColor,
  },
};
