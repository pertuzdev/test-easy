import React from 'react';
import { Image, StyleSheet, Text, TextInput, View } from 'react-native';
import { hp, wp, font, colors, pixel } from '../../../utils';
import { ErrorItem } from '../../../../assets/image';
import { CustomCircleIcon } from '../../../components';
import getSymbolFromCurrency from 'currency-symbol-map';
import { useSelector } from 'react-redux';

function IncrementDecrementItemBox({ item, incrementTap, decrementTap, onTapChange }) {
  const { userData } = useSelector((store) => store.loginSignupReducer);
  const currency = getSymbolFromCurrency(item?.currency);

  return (
    <View style={styles.cartItem}>
      <Image
        source={
          Array.isArray(item?.photo) && item?.photo?.length > 0 && item?.photo[0]?.url
            ? { uri: item?.photo[0]?.url }
            : ErrorItem
        }
        style={styles.productImage}
      />
      <View style={styles.itemDetails}>
        <Text style={styles.itemText} numberOfLines={2} ellipsizeMode="tail">
          {item?.name}
        </Text>
        {userData?.active_plan ? (
          <Text style={styles.itemPrice}>
            {currency} {(item?.quantity * item?.price)}
          </Text>
        ) : (
          <Text style={styles.itemPrice}>
            {currency} {(item?.quantity * item?.price_regular)}
          </Text>
        )}
      </View>

      <View style={styles.quantityContainer}>
        <CustomCircleIcon
          iconName={item?.quantity <= 1 ? 'trash-can-outline' : 'minus'}
          onPress={decrementTap}
          iconColor={colors.whiteColor}
          containerStyle={{ backgroundColor: colors.primaryColor1 }}
        />

        <TextInput
          style={styles.quantityText}
          value={item?.quantity?.toString()}
          keyboardType="numeric"
          onChangeText={onTapChange}
          maxLength={5}
        />
        <CustomCircleIcon
          iconName={'plus'}
          onPress={incrementTap}
          iconColor={colors.whiteColor}
          containerStyle={{ backgroundColor: colors.primaryColor1 }}
        />
      </View>
    </View>
  );
}

export default IncrementDecrementItemBox;

const styles = StyleSheet.create({
  cartItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.mainColor,
    padding: 10,
    borderRadius: 8,
  },
  productImage: {
    width: pixel(55),
    height: pixel(55),
    resizeMode: 'cover',
    marginRight: 16,
  },
  itemDetails: {
    flex: 1,
    gap: 5,
    marginRight: 10,
  },
  itemText: {
    ...font(400, 14, colors.descriptionColor),
  },
  itemPrice: {
    ...font(600, 16, colors.primaryColor1),
    // color: '#5D6C70',
  },
  regularPriceStyle: {
    ...font(400, 12, colors.descriptionColor),
    textDecorationLine: 'line-through',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  button: {
    backgroundColor: colors.primaryColor1,
    borderRadius: pixel(16),
    width: pixel(27),
    height: pixel(27),
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    ...font(400, 20),
  },
  quantityText: {
    ...font(600, 18),
    borderRadius: 4,
    paddingHorizontal: 4,
    paddingVertical: 2,
    marginHorizontal: 10,
    borderColor: colors.boxColor,
    borderWidth: 1,
    height: hp(30),
    minWidth: wp(40),
    maxWidth: wp(80),
    textAlign: 'center',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
