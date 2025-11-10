import React from 'react';
import { StyleSheet, View } from 'react-native';
import GenericIcon from './GenericIcon';
import { colors, hp, pixel } from '../../utils';

function CircleIcon({ name, iconStyle, boxStyle }) {
  return (
    <View style={[styles.iconStyle, boxStyle]}>
      <GenericIcon
        name={name}
        style={[
          {
            fontSize: pixel(17),
            color: colors.primaryColor1,
          },
          iconStyle,
        ]}
        isMaterialCommunityIcons={true}
      />
    </View>
  );
}

export default CircleIcon;

const styles = StyleSheet.create({
  iconStyle: {
    width: pixel(32),
    height: pixel(32),
    borderRadius: 24,
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.backgroundColor,
  },
});
