import React from 'react';
import { View, StyleSheet } from 'react-native';
import PropTypes from 'prop-types';

// Components
import Ripple from 'react-native-material-ripple';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'; //Mujeeb

// Utils
import { colors } from '../../../utils';
import { verticalScale } from 'react-native-size-matters';
import { RFValue } from 'react-native-responsive-fontsize';

function Actions({ onCancelImage, onSelectImage }) {
  const iconSize = RFValue(24, 800);

  return (
    <View style={styles.actionsContainer}>
      <Ripple
        rippleColor="#FFF"
        style={[styles.button, styles.cancelButton]}
        onPress={onCancelImage}
      >
        <MaterialIcons color="#fff" name="close" size={iconSize} />
      </Ripple>
      <Ripple rippleColor="#FFF" style={[styles.button, styles.doneButton]} onPress={onSelectImage}>
        <MaterialIcons color="#fff" name="done" size={iconSize} />
      </Ripple>
    </View>
  );
}

Actions.propTypes = {
  onCancelImage: PropTypes.func.isRequired,
  onSelectImage: PropTypes.func.isRequired,
};

const styles = StyleSheet.create({
  actionsContainer: { justifyContent: 'center', flexDirection: 'row' },
  button: {
    width: verticalScale(56),
    height: verticalScale(56),
    elevation: 5,
    backgroundColor: 'red',
    borderRadius: 60,
    // overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 12,
  },
  cancelButton: {
    backgroundColor: colors.cancelColor,
  },
  doneButton: {
    backgroundColor: colors.accentColor,
  },
});

export default Actions;
