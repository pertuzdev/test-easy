import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { MultipleSelectList } from 'react-native-dropdown-select-list';
import { colors, font, wp, hp } from '../utils';

export default function MultipleDropdownBox({
  data,
  maxHeight = hp(400),
  arrowicon,
  setSelected,
  save = 'key',
  searchPlaceholder = 'Search Allergies',
  label = 'Allergies',
  search = true,
  placeholder = '',
  dropDownStyles = {},
  defaultOption = {},
}) {
  return (
    <MultipleSelectList
      search={search}
      placeholder={placeholder}
      searchPlaceholder={searchPlaceholder}
      dropdownStyle={styles.dropDownStyles}
      defaultOption={defaultOption}
      inputStyles={{ ...font(400, 14, colors.descriptionColor) }}
      dropdownTextStyles={{ ...font(400, 14, colors.primaryColor1) }}
      maxHeight={maxHeight}
      arrowicon={arrowicon}
      label={label}
      labelStyles={{ ...font(400, 14, colors.textColor) }}
      boxStyles={[styles.boxStyles, dropDownStyles]}
      disabledCheckBoxStyles={styles.disabledCheckBoxStyles}
      badgeStyles={styles.badgeStyles}
      badgeTextStyles={{ ...font(400, 14, colors.primaryColor1) }}
      setSelected={setSelected}
      data={data}
      save="value"
    />
  );
}

const styles = StyleSheet.create({
  dropDownStyles: {
    borderRadius: 8,
    textAlign: 'left',
  },
  boxStyles: {
    backgroundColor: colors.textInputColor,
    borderWidth: 0,
    width: wp(320),
    padding: 0,
    margin: 0,
  },
  disabledCheckBoxStyles: {
    borderWidth: 1,
    borderColor: colors.descriptionColor,
    backgroundColor: 'red',
  },
  badgeStyles: { backgroundColor: colors.mainColor },
});
