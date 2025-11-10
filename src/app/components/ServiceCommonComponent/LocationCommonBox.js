import React from 'react';
import { StyleSheet, TouchableOpacity, View, Text, Image } from 'react-native';
import { colors, font, hp, pixel, wp } from '../../utils';
import { Logo } from '../../../assets';

function LocationCommonBox({ onTapBox, item, icon1, icon2, disabled = false }) {
  return (
    <TouchableOpacity
      disabled={disabled}
      style={[styles.card, { opacity: disabled ? 0.5 : 1 }]}
      onPress={onTapBox}
    >
      <Image
        source={
          Array.isArray(item?.photo) && item?.photo[0]?.url ? { uri: item?.photo[0]?.url } : Logo
        }
        style={styles.image}
        resizeMode="contain"
      />
      <View style={styles.storeAddress}>
        <Text style={styles.locationText} numberOfLines={2}>
          {item?.name}
        </Text>
        <View style={{ flexDirection: 'row' }}>
          <View style={styles.text}>
            {icon1}
            <Text style={styles.textLocation}>{item?.distance}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

export default LocationCommonBox;

const styles = StyleSheet.create({
  card: {
    width: wp(360),

    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderRadius: 12,
    backgroundColor: colors.boxColor,
  },
  storeAddress: {
    gap: 5,
    width: wp(270),
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  banner: {
    height: hp(96),
    resizeMode: 'contain',
    marginVertical: 20,
  },
  iconImage: {
    width: wp(20),
    height: hp(16),
    justifyContent: 'center',
    alignItems: 'center',
  },

  image: {
    width: pixel(64),
    height: pixel(64),
    borderRadius: 5,
  },
  locationText: {
    marginLeft: 15,
    color: colors.primaryColor1,
    ...font(600, 14),
  },
  locationIcon: {},
  list: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  },
  text: {
    flexDirection: 'row',
    width: '45%',

    justifyContent: 'flex-start',
    alignItems: 'center',
    gap: 5,
    padding: 5,
    paddingHorizontal: 13,
  },
  textLocation: {
    ...font(400, 14, colors.descriptionColor),
  },
});
