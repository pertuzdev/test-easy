import React from 'react';
import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import { DeleteIcon, Minus, Plus } from '../../../../assets/icons';
import { hp, wp, font, colors } from '../../../utils';

function IncrementDecrementBox({ item, incrementTap, decrementTap, onTapChange }) {
  return (
    <View style={styles.quantityContainer}>
      <TouchableOpacity style={styles.button} onPress={decrementTap}>
        {item?.quantity === 1 ? <DeleteIcon /> : <Minus fill="#fff" />}
      </TouchableOpacity>
      <TextInput
        style={styles.quantityText}
        value={item?.quantity?.toString()}
        keyboardType="numeric"
        onChangeText={onTapChange}
        maxLength={4}
      />
      <TouchableOpacity style={styles.button} onPress={incrementTap}>
        <Plus fill="#fff" />
      </TouchableOpacity>
    </View>
  );
}

export default IncrementDecrementBox;

const styles = StyleSheet.create({
  quantityContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    paddingBottom: 5,
    alignItems: 'center',
  },
  button: {
    backgroundColor: colors.primaryColor1,
    borderRadius: 16,
    width: wp(30),
    height: hp(30),
    justifyContent: 'center',
    alignItems: 'center',
  },

  quantityText: {
    ...font(600, 18),
    borderRadius: 4,
    paddingHorizontal: 4,
    paddingVertical: 2,
    marginHorizontal: 10,
    borderColor: colors.textInputColor,
    borderWidth: 1,
    height: hp(30),
    minWidth: wp(55),
    maxWidth: wp(67),
    textAlign: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.backgroundColor,
  },
});
