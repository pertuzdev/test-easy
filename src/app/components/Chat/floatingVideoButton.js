import React from 'react';
import PropTypes from 'prop-types';
import { StyleSheet } from 'react-native';
import LottieView from 'lottie-react-native';
import Ripple from 'react-native-material-ripple';
import { colors, dimens } from '../../utils';
import { Live } from '../../../assets';

function FloatingVideoButton({
  onOpenCall = () => { },
}) {

  return (
    <Ripple rippleColor={colors.cancelColor} style={styles.container} onPress={onOpenCall}>
      <LottieView
        loop
        autoPlay
        source={Live}
        style={{ flex: 1 }}
        resizeMode="cover"
      />
    </Ripple>
  );
}

FloatingVideoButton.propTypes = {
  onOpenCall: PropTypes.func,
};

const styles = StyleSheet.create({
  container: {
    right: 0,
    width: 62,
    height: 62,
    zIndex: 200,
    elevation: 15,
    borderRadius: 18,
    overflow: 'hidden',
    position: 'absolute',
    backgroundColor: '#FFF',
    top: dimens.height / 2.5,
  },
});

export default FloatingVideoButton;
