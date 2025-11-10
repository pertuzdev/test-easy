import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import { ErrorItem } from '../../../assets/image';
import { colors, font, hp, wp } from '../../utils';

export default function PaymentHistoryDetailBox({
  imageSource,
  name,
  status,
  dateTime,
  cost,
  imageStyle,
  onPress,
  currency,
  showDetails = true,
}) {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <Image source={imageSource ? imageSource : ErrorItem} style={[styles.image, imageStyle]} />
      <View style={styles.info}>
        <View style={styles.rowContainer}>
          <Text
            numberOfLines={1}
            ellipsizeMode="tail"
            style={[styles.pendingStyle, { width: '70%' }]}
          >
            {name ? name : null}
          </Text>
          {showDetails ? (
            <Text style={styles.pendingStyle}>{status ? status : 'pending'}</Text>
          ) : null}
        </View>
        <View style={styles.rowContainer}>
          <Text style={styles.pendingStyle}>{dateTime ? dateTime : 'no data'}</Text>
          {showDetails ? (
            <Text style={styles.pendingStyle}>
              {currency} {cost ? cost : 0.0}
            </Text>
          ) : null}
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  pendingStyle: { ...font(600, 14, colors.descriptionColor) },
  container: {
    flexDirection: 'row',
    backgroundColor: colors.boxColor,
    borderRadius: 12,
    padding: wp(17),
    alignItems: 'center',
  },
  image: { height: hp(64), width: wp(64), borderRadius: 10 },
  info: {
    borderRadius: 12,
    flex: 1,
    alignItems: 'center',
  },
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
    alignItems: 'center',
    paddingHorizontal: 17,
    width: '100%',
  },
});
