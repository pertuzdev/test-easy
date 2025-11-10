import React from 'react';
import PropTypes from 'prop-types';
import { View, TouchableOpacity, TextInput, StyleSheet } from 'react-native';
import { Minus, Plus } from '../../../../../assets/icons';
import { font, hp, wp, colors } from '../../../../utils';

const PlusMinusButton = ({ selectItem, handleDecrement, handleIncrement, handleQuantityChange }) => {
  return (
    <View style={styles.quantityContainer}>
      <TouchableOpacity style={styles.button} onPress={handleDecrement}>
        <Minus fill={colors.primaryColor1} />
      </TouchableOpacity>
      <TextInput
        style={styles.quantityText}
        value={selectItem?.quantity?.toString() || '0'}
        keyboardType="numeric"
        onChangeText={(text) => {
          const numericValue = text.replace(/[^0-9]/g, '');
          handleQuantityChange(numericValue);
        }}
        maxLength={4}
      />
      <TouchableOpacity style={styles.button} onPress={handleIncrement}>
        <Plus fill={colors.primaryColor1} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  quantityContainer: {
    flexDirection: 'row',
  },
  button: {
    backgroundColor: colors.boxColor,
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
    borderColor: colors.boxColor,
    borderWidth: 1,
    height: hp(30),
    minWidth: wp(30),
    maxWidth: wp(80),
    textAlign: 'center',
    justifyContent: 'center',
    alignItems: 'center',
  },
});


PlusMinusButton.propTypes = {
  selectItem: PropTypes.shape({
    quantity: PropTypes.number,
  }),
  handleDecrement: PropTypes.func.isRequired,
  handleIncrement: PropTypes.func.isRequired,
  handleQuantityChange: PropTypes.func.isRequired,
};

export default PlusMinusButton;
