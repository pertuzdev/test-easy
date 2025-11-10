import { ActivityIndicator, StyleSheet, TouchableOpacity, View } from 'react-native';
import React from 'react';
import GenericIcon from './vector_icon/GenericIcon';
import { colors, hp, pixel, wp } from '../utils';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { ArrowDown } from '../../assets';
import { Camera } from '../../assets/icons';

export function CloseIconCircle({
  containerStyle,
  iconSize = pixel(20),
  onPress,
  iconColor = colors.primaryColor1,
}) {
  return (
    <TouchableOpacity style={[styles.iconContainer, containerStyle]} onPress={onPress}>
      <GenericIcon
        name={'close'}
        style={{
          fontSize: iconSize,
          color: iconColor,
        }}
        isMaterialCommunityIcons={true}
      />
    </TouchableOpacity>
  );
}
export function TrashIconCircle({
  containerStyle,
  iconSize,
  onPress,
  iconColor = colors.primaryColor1,
}) {
  return (
    <TouchableOpacity style={[styles.iconContainer, containerStyle]} onPress={onPress}>
      <GenericIcon
        name={'trash-can-outline'}
        style={{
          fontSize: iconSize ? iconSize : pixel(20),
          color: iconColor,
        }}
        isMaterialCommunityIcons={true}
      />
    </TouchableOpacity>
  );
}
export function CustomCircleIcon({
  iconName,
  containerStyle,
  iconSize = pixel(20),
  onPress,
  iconColor = colors.primaryColor1,
}) {
  return (
    <TouchableOpacity style={[styles.iconContainer, containerStyle]} onPress={onPress}>
      <GenericIcon
        name={iconName}
        style={{
          fontSize: iconSize,
          color: iconColor,
        }}
        isMaterialCommunityIcons={true}
      />
    </TouchableOpacity>
  );
}
export const CalendarIcon = ({ containerStyle, iconSize }) => {
  return (
    <View style={{ containerStyle }}>
      <GenericIcon
        isMaterialCommunityIcons
        name={'calendar-month-outline'}
        style={{ fontSize: iconSize ? iconSize : pixel(28), color: colors.primaryColor1 }}
      />
    </View>
  );
};

export const CameraCircle = ({
  containerStyle,
  height,
  width,
  Icon = Camera,
  iconColor = colors.primaryColor1,
  onPress,
}) => {
  return (
    <TouchableOpacity style={[styles.iconContainer, containerStyle]} onPress={onPress}>
      <Icon height={height} width={width} stroke={iconColor} />
    </TouchableOpacity>
  );
};
export const ArrowDownCircleIcon = ({ containerStyle, height = 14, width = 14, onPress }) => {
  return (
    <TouchableOpacity
      style={[
        styles.iconContainer,
        containerStyle,
        {
          borderWidth: 1.5,
          borderColor: colors.primaryColor1,
          paddingTop: hp(2),
          backgroundColor: colors.whiteColor,
        },
      ]}
      onPress={onPress}
    >
      <ArrowDown height={height} width={width} />
    </TouchableOpacity>
  );
};
export const ShareCircleIcon = ({ containerStyle, onPress, iconStyle }) => {
  return (
    <TouchableOpacity style={[styles.circleIconBox, containerStyle]} onPress={onPress}>
      <GenericIcon
        name={'export-variant'}
        style={[styles.iconStyle, iconStyle]}
        isMaterialCommunityIcons={true}
      />
    </TouchableOpacity>
  );
};

export const LikeUnlikeIcon = ({
  containerStyle,
  iconSize = 14,
  likeColor = '#DC4E4E',
  onPress,
  liked = false,
  disabled = false,
  loading = false,
}) => {
  return (
    <TouchableOpacity
      style={[styles.circleIconBox, containerStyle]}
      onPress={onPress}
      disabled={disabled}
    >
      {loading ? (
        <ActivityIndicator color={colors.primaryColor1} size={20} />
      ) : (
        <AntDesign name="heart" size={iconSize} color={liked ? likeColor : '#808080'} />
      )}
    </TouchableOpacity>
  );
};
export const dropDownIconBox = () => {
  return (
    <View style={styles.dropDownIcon}>
      <GenericIcon
        name={'chevron-down'}
        style={{
          fontSize: pixel(25),
          color: colors.whiteColor,
        }}
        isMaterialCommunityIcons={true}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  iconContainer: {
    height: pixel(25),
    width: pixel(25),
    borderRadius: pixel(25),
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleIconBox: {
    height: pixel(24),
    width: pixel(24),
    borderRadius: pixel(25),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.backgroundColor,
  },
  iconStyle: {
    fontSize: pixel(22),
    color: colors.primaryColor1,
  },
  dropDownIcon: {
    width: wp(40),
    backgroundColor: colors.primaryColor1,
    height: hp(25),
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
