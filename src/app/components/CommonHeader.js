import React from 'react';
import { Text, View, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { hp, wp, font, colors, pixel } from '../utils';
import GenericIcon from './vector_icon/GenericIcon';
import { goBack } from '../navigation/RouterServices';

function CommonHeader({
  title = '',
  show = false,
  showBack = true,
  showTitle = true,
  showTitleDescription = false,
  rightIcon = false,
  backIconColor = colors.primaryColor1,
  centerTitleColor = colors.primaryColor1,
  onIconTap = () => { },
  onBackPress = null,
  subDescStyle = {},
  centerBoxStyles = {},
}) {
  return (
    <View style={styles.container}>
      {showBack ? (
        <TouchableOpacity
          onPress={() => {
            if (onBackPress) {
              onBackPress();
            }
            goBack();
          }}
        >
          <GenericIcon
            name={'chevron-left'}
            style={{
              fontSize: pixel(35),
              color: backIconColor,
            }}
            isMaterialCommunityIcons={true}
          />
        </TouchableOpacity>
      ) : (
        <View />
      )}
      <View style={[styles.centerBoxTitle, centerBoxStyles]}>
        {title && (
          <Text
            style={[
              styles.headerTitle,
              centerTitleColor,
              { ...(!rightIcon && { marginRight: wp(30) }) },
            ]}
            numberOfLines={2}
          >
            {title}
          </Text>
        )}
        {showTitleDescription && (
          <Text
            style={[
              styles.headerTitle,
              { ...font(400, 12, colors.primaryColor1), textAlign: 'center' },
              subDescStyle,
            ]}
            numberOfLines={1}
          >
            {showTitleDescription}
          </Text>
        )}
      </View>

      {rightIcon ? <TouchableOpacity onPress={onIconTap}>{rightIcon}</TouchableOpacity> : <View />}
    </View>
  );
}
const styles = StyleSheet.create({
  centerBoxTitle: {
    alignItems: 'center',
    gap: 3,
    width: '65%',
  },
  container: {
    paddingBottom: hp(10),
    flexDirection: 'row',
    width: '100%',
    paddingHorizontal: wp(10),
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.transparentColor,
  },
  image: {
    width: wp(34),
    height: hp(36),
  },
  headerTitle: {
    ...font(600, 17, colors.primaryColor1),
    textAlign: 'center',
  },
});
export default CommonHeader;
