import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { hp, wp, font, colors } from '../../utils';
import { NoDataIcon } from '../../../assets/icons';

function EmptyList({ title = 'Empty', subtitle = ' ', height = 136, width = 136 }) {
  return (
    <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>
      <Image source={NoDataIcon} style={{ width: wp(width), height: hp(height) }} />
      <Text style={styles.noDataText}>{title}</Text>
      {subtitle ? <Text style={styles.subtitleText}>{subtitle}</Text> : null}
    </View>
  );
}

export default EmptyList;
const styles = StyleSheet.create({
  noDataText: {
    marginTop: hp(40),
    textAlign: 'center',
    ...font(600, 14, colors.descriptionColor),
  },
  subtitleText: {
    marginTop: hp(12),
    textAlign: 'center',
    ...font(400, 14, colors.descriptionColor),
  },
});
