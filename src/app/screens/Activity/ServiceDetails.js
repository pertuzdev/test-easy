import React from 'react';
import { StyleSheet, View, Text, Image } from 'react-native';
import { colors, font, hp, wp } from '../../utils';
import { ErrorItem } from '../../../assets/image';
import { useTranslation } from 'react-i18next';

export default function ServiceDetails({
  imageSource,
  itemName,
  itemDescription,
  itemPrice,
  itemDiscount,
  itemAmount,
  currency = '$',
}) {
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t('service_details.title')}</Text>
      <View style={styles.content}>
        <Image source={imageSource ?? ErrorItem} style={styles.image} />
        <View style={styles.textContainer}>
          <Text style={styles.text}>{itemName}</Text>
          <Text style={styles.text}>{itemDescription}</Text>
          <View style={styles.priceContainer}>
            <Text style={styles.price}>{`${currency}${itemPrice}`}</Text>
            <Text style={styles.discount}>{`${currency}${itemDiscount ?? ''}`}</Text>
          </View>
        </View>
        <View style={styles.amountContainer}>
          <Text style={styles.amountText}>x{itemAmount}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: 7,
    borderBottomWidth: 1,
    borderBottomColor: '#5D6C7080',
  },
  title: {
    ...font(600, 16, colors.primaryColor1),
  },
  content: {
    display: 'flex',
    flexDirection: 'row',
    gap: 7,
    paddingVertical: 10,
    paddingHorizontal: 8,
  },
  image: {
    width: wp(80),
    height: hp(80),
  },
  textContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: 7,
    marginLeft: 12,
  },
  text: { ...font(400, 14, colors.subTextColor) },
  priceContainer: {
    display: 'flex',
    flexDirection: 'row',
  },
  price: { ...font(600, 14, colors.primaryColor1) },
  discount: { fontSize: 7, textDecorationLine: 'line-through' },
  amountContainer: {
    alignSelf: 'center',
    marginLeft: 'auto',
    display: 'flex',
    backgroundColor: '#FAFAFA',
    borderWidth: 1,
    borderColor: '#E4ECF2',
    borderRadius: 4,
    paddingVertical: 8,
    paddingHorizontal: 10,
  },
  amountText: { ...font(600, 20, colors.primaryColor1) },
});
