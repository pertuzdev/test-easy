import React from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { colors, hp, pixel, wp, font } from '../utils';
import GenericIcon from './vector_icon/GenericIcon';

function CommonSearchField({
  placeholder,
  value,
  onChangeText,
  searchIconColor = '#000',
  inputStyles = {},
  iconBackgroundColor = colors.descriptionColor,
  containerStyle,
  onFocus,
  defaultValue = '',
}) {
  return (
    <View style={[styles.searchContainer, containerStyle]}>
      <TextInput
        style={[styles.searchInput, inputStyles]}
        placeholder={placeholder}
        onChangeText={onChangeText}
        defaultValue={defaultValue}
        value={value}
        onFocus={onFocus}
        placeholderTextColor={colors.descriptionColor}
      />
      <View style={[styles.searchIcon, { backgroundColor: iconBackgroundColor }]}>
        <GenericIcon
          name={'magnify'}
          style={{
            fontSize: pixel(17),
            color: searchIconColor,
          }}
          isMaterialCommunityIcons={true}
        />
      </View>
    </View>
  );
}
export default CommonSearchField;

export function SearchTextViewField({
  containerStyle,
  iconBackgroundColor,
  searchIconColor,
  onTap,
  text,
}) {
  return (
    <TouchableOpacity
      style={[styles.searchContainer, styles.searchContainer1, containerStyle]}
      onPress={onTap}
    >
      <Text style={{ ...font(400, 14, colors.descriptionColor), marginLeft: 10 }}>{text}</Text>
      <View style={[styles.searchIcon, { backgroundColor: iconBackgroundColor }]}>
        <GenericIcon
          name={'magnify'}
          style={{
            fontSize: pixel(17),
            color: searchIconColor,
          }}
          isMaterialCommunityIcons={true}
        />
      </View>
    </TouchableOpacity>
  );
}
const styles = StyleSheet.create({
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: wp(20),
    marginVertical: hp(5),
    height: hp(40),
    borderRadius: 30,
    backgroundColor: '#F0F4F7',
  },

  searchInput: {
    flex: 1,
    borderColor: '#F0F4F7',
    height: hp(40),
    paddingVertical: hp(5),
    paddingHorizontal: wp(20), // Adjust padding based on the search icon width
  },
  searchIcon: {
    width: pixel(24),
    height: pixel(24),
    borderRadius: pixel(24),
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
