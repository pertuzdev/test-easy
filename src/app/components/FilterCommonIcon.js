import React from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, font } from '../utils';

function FilterCommonIcon({ containerStyle = {}, nameOfFilter = '', iconPath, onTap }) {
  return (
    <TouchableOpacity style={[styles.container, containerStyle]} onPress={onTap}>
      {iconPath}
      <Text style={styles.textStyle}>{nameOfFilter}</Text>
    </TouchableOpacity>
  );
}

export default FilterCommonIcon;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
    width: '100%',
    height: 40,
  },
  textStyle: { paddingHorizontal: 10, ...font(400, 12, colors.skipBtnColor) },
});
