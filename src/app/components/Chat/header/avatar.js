import React from 'react';
import { Image, StyleSheet } from 'react-native';
import PropTypes from 'prop-types';

// Components
import Ripple from 'react-native-material-ripple';

import { verticalScale } from 'react-native-size-matters';
const DEFAULT_URL = 'https://api.easymd.co/public/default/profile/user.png';

function Avatar({ URL, onPress, size, rounded, style }) {
  const dimensions = getAvatarDimensions(size);
  const radius = rounded ? { borderRadius: dimensions.width / 2 } : {};

  return (
    <Ripple style={styles.avatar} onPress={onPress}>
      <Image
        source={{ uri: URL || DEFAULT_URL }}
        style={style ? style : [styles.image, dimensions, radius]}
      />
    </Ripple>
  );
}

function getAvatarDimensions(size) {
  switch (size) {
    case 'xxs':
      return {
        width: verticalScale(28),
        height: verticalScale(28),
        borderBottomWidth: 1,
        borderColor: '#eeeeee',
      };
    case 'xs':
      return {
        width: verticalScale(36),
        height: verticalScale(36),
        borderBottomWidth: 1,
        borderColor: '#eeeeee',
      };
    case 'sm':
      return { width: verticalScale(44), height: verticalScale(44) };
    case 'md':
      return { width: verticalScale(95), height: verticalScale(95) };
    case 'lg':
      return { width: 120, height: 120 };
    default:
      return { width: verticalScale(44), height: verticalScale(44) };
  }
}

Avatar.defaultProps = {
  // URL: DEFAULT_URL,
  onPress: () => {},
  size: 'sm',
  rounded: false,
};

Avatar.propTypes = {
  URL: PropTypes.string,
  onPress: PropTypes.func,
  size: PropTypes.string,
  rounded: PropTypes.bool,
};

export default Avatar;

const styles = StyleSheet.create({
  avatar: {
    borderRadius: 8,
    overflow: 'hidden',
  },
  image: {
    backgroundColor: '#fff',
  },
});
