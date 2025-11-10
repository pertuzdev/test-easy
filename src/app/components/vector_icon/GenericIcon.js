import React from 'react';
import PropTypes from 'prop-types';
import Icon from 'react-native-vector-icons/MaterialIcons';
import MaterialIcon from 'react-native-vector-icons/MaterialCommunityIcons';

const GenericIcon = ({
  name,
  style,
  disabled = false,
  onPress = null,
  isMaterialCommunityIcons,
}) =>
  isMaterialCommunityIcons ? (
    <MaterialIcon
      name={`${name}`}
      style={style}
      onPress={onPress}
      active={!disabled}
    />
  ) : (
    <Icon name={`${name}`} style={style} onPress={onPress} active={!disabled} />
  );
GenericIcon.propTypes = {
  name: PropTypes.string.isRequired,
  style: PropTypes.object,
  disabled: PropTypes.bool,
  onPress: PropTypes.func,
  isMaterialCommunityIcons: PropTypes.bool,
};

export default GenericIcon;
