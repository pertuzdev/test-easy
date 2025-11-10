import React from 'react';
import GenericIcon from '../../../components/vector_icon/GenericIcon';
import { View, Text, StyleSheet } from 'react-native';
import { colors, pixel, font } from '../../../utils';
import { navigate } from '../../../navigation/RouterServices';

function CommonHeaderDelivery({
  firstIcon = null,
  secondIcon = null,
  thirdIcon = null,
  time = '',
  totalTime = '',
}) {
  return (
    <View style={styles.containerButton}>
      {firstIcon && (
        <View style={styles.iconButton}>
          <GenericIcon name={firstIcon} style={styles.iconStyle} isMaterialCommunityIcons={true} />
          <Text style={{ ...font(600, 12, colors.descriptionColor) }}>{time}</Text>
        </View>
      )}
      {secondIcon && (
        <View style={styles.secondIconBox}>
          {secondIcon}
          <Text style={styles.timeStyle}>{totalTime}</Text>
        </View>
      )}
      {thirdIcon && (
        <GenericIcon
          name={thirdIcon}
          style={styles.thirdIconBox}
          onPress={() => navigate('BusinessInfo')}
          isMaterialCommunityIcons={true}
        />
      )}
    </View>
  );
}

export default CommonHeaderDelivery;
const styles = StyleSheet.create({
  containerButton: {
    paddingVertical: 20,
    paddingHorizontal: 20,
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
  },
  iconButton: {
    gap: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconStyle: {
    fontSize: pixel(17),
    color: colors.descriptionColor,
  },
  secondIconBox: {
    gap: 5,
    flexDirection: 'row',
    alignItems: 'center',
  },
  thirdIconBox: {
    fontSize: pixel(20),
    color: colors.descriptionColor,
  },
  timeStyle: {
    ...font(400, 12, colors.descriptionColor),
  },
});
