import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

import { RighIcon } from '../../../../assets/icons';
import { hp, wp, font, colors } from '../../../utils';

function CartBottom({ title, onPress, show = true }) {
  return show ? (
    <TouchableOpacity onPress={onPress} style={style.containerStyle}>
      <View style={style.container}>
        <View style={{ flexDirection: 'row', marginTop: hp(15) }}>
          <Text style={{ ...font(400, 16), marginRight: wp(10) }}>{title}</Text>
          <RighIcon />
        </View>
      </View>
    </TouchableOpacity>
  ) : null;
}
export default CartBottom;
const style = StyleSheet.create({
  container: {
    width: '100%',
    height: hp(170),
    backgroundColor: colors.mainColor,

    alignItems: 'center',
  },
  containerStyle: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    left: 0,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
    zIndex: 100,
  },
});
