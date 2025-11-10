import React from 'react';
import { StyleSheet, View } from 'react-native';
import { colors, pixel } from '../utils';
import useCart from '../services/ScreenAPI/useCart';
import { CartItemIcon } from '../../assets/icons';

function CartIsEmptyOrNot({ iconBoxStyle = {}, iconSize = 16, outerBox = {} }) {
  const { isCartEmpty } = useCart();

  return (
    <View style={styles.boxStyle}>
      <View style={[styles.iconStyle, iconBoxStyle]}>
        <CartItemIcon height={16} width={16} />
      </View>

      {isCartEmpty() && <View style={styles.boxCount} />}
    </View>
  );
}

export default CartIsEmptyOrNot;

const styles = StyleSheet.create({
  boxStyle: {
    backgroundColor: colors.transparentColor,
  },
  boxCount: {
    position: 'absolute',
    right: pixel(10),
    top: pixel(2),
    height: pixel(10),
    width: pixel(10),
    borderRadius: pixel(5),
    backgroundColor: colors.mainColor,
  },
  iconStyle: {
    width: pixel(40),
    height: pixel(40),
    borderRadius: 37,
    marginRight: 10,

    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.backgroundColor,
  },
});
