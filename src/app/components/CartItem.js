import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
import React, { useEffect, useState } from 'react';
import { colors, font, hp } from '../utils';
import { navigate } from '../navigation/RouterServices';
import { ErrorItem } from '../../assets/image';
import { useTranslation } from 'react-i18next';
import PrimaryButton from './PrimaryButton';
import getSymbolFromCurrency from 'currency-symbol-map';
import useCart from '../services/ScreenAPI/useCart';
import IncrementDecrementBox from '../screens/Dashboard/CommonScreen/IncrementDecrementBox';
import { useDispatch, useSelector } from 'react-redux';
import { setSelectItem } from '../redux/Cart/CartSlice';

export default function CartItem({
  item,
  cardStyle = {},
  disable = false,
  buttonName = null,
  isIncementAllow = true,
}) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [isFocused, setIsFocused] = useState(false);
  const currency = getSymbolFromCurrency(item?.currency);
  const { addItemIntoCart, isCheckItemCart, quantityIncDescCart, addQuantityOnChange } = useCart();
  const { cartItems, loading } = useSelector((store) => store.cartReducer);
  const { userData } = useSelector((store) => store.loginSignupReducer);
  const [itemData, setItemData] = useState(item);
  const regularPrice = itemData.price_regular;
  const price = itemData.price;

  useEffect(() => {
    var data = cartItems.find((itemVal) => itemVal?.id === item?.id);
    if (data) {
      setItemData(data);
    } else {
      setItemData(item);
    }
  }, [loading, isFocused]);

  const handleQuantityChange = (item, newQuantity) => {
    if (item?.price > 0) {
      setIsFocused(!isFocused);
      addQuantityOnChange(item, newQuantity);
      setIsFocused(!isFocused);
    }
  };

  const handleIncrement = (item) => {
    if (item?.price > 0) {
      quantityIncDescCart(item, 1);
    }
  };

  const handleDecrement = (item) => {
    if (item?.quantity > 1) {
      quantityIncDescCart(item, -1);
    } else {
      if (item?.quantity == 1) {
        quantityIncDescCart(item, -1, true);
      } else {
        quantityIncDescCart(item, 0, true);
      }
    }
  };

  return (
    <TouchableOpacity
      style={[styles.card, cardStyle]}
      onPress={() => {
        if (itemData?.quantity === undefined) {
          dispatch(setSelectItem({ ...itemData, quantity: 1 }));
        } else {
          dispatch(setSelectItem(itemData));
        }
        navigate('ProductItem');
      }}
    >
      <Image
        source={
          Array.isArray(itemData?.photo) && itemData?.photo?.length > 0 && itemData?.photo[0]?.url
            ? { uri: itemData?.photo[0]?.url }
            : ErrorItem
        }
        style={styles.image}
        resizeMode="cover"
      />
      <View style={styles.boxContainer}>
        <View>
          {userData?.active_plan ? (
            <View style={{ flexDirection: 'row', alignItems: 'flex-end' }}>
              <Text style={styles.textAmountStyle}>
                {currency} {price}
              </Text>
              <Text style={styles.regularPriceStyle}>
                {currency} {regularPrice}
              </Text>
            </View>
          ) : (
            <Text style={styles.textAmountStyle} numberOfLines={1}>
              {currency} {Number(regularPrice || 0).toFixed(2)}
            </Text>
          )}

          <Text ellipsizeMode="tail" style={styles.secondDescTextStyle} numberOfLines={3}>
            {itemData?.name}
          </Text>
        </View>
        {isCheckItemCart(itemData) && itemData?.quantity > 0 && isIncementAllow ? (
          <IncrementDecrementBox
            item={itemData}
            incrementTap={() => {
              handleIncrement(itemData);
            }}
            decrementTap={() => {
              handleDecrement(itemData);
            }}
            onTapChange={(newQuantity) => {
              handleQuantityChange(itemData, newQuantity);
            }}
          />
        ) : (
          <PrimaryButton
            title={buttonName === null ? t('primary_Button.to_schedule') : buttonName}
            onPress={() => {
              if ([0, 4, 1, 8].includes(itemData?.company?.type) && isIncementAllow) {
                addItemIntoCart(itemData);
              } else {
                if (itemData?.quantity === undefined) {
                  dispatch(setSelectItem({ ...itemData, quantity: 1 }));
                } else {
                  dispatch(setSelectItem(itemData));
                }
                navigate('ProductItem');
              }
            }}
            disabled={disable}
            buttonStyles={styles.btnBoxStyle}
            textStyles={styles.btnBoxTextStyle}
          />
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  text: {
    ...font(600, 20, '#003970'),
  },
  image: {
    width: '100%',
    height: hp(105),
  },
  card: {
    width: '47%',
    backgroundColor: colors.boxColor,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    overflow: 'hidden',
    justifyContent: 'space-between',
  },
  boxContainer: { justifyContent: 'space-between', height: hp(150) },
  textAmountStyle: {
    ...font(600, 16, colors.primaryColor1),
    marginTop: 8,
    paddingLeft: 5,
  },
  regularPriceStyle: {
    ...font(400, 12, colors.descriptionColor),
    textDecorationLine: 'line-through',
    marginTop: 8,
    paddingLeft: 5,
  },
  secondDescTextStyle: {
    ...font(400, 14),
    color: colors.descriptionColor,
    paddingLeft: 5,
    paddingRight: 2,
    marginTop: 5,
  },
  btnBoxStyle: { height: hp(40) },
  btnBoxTextStyle: { ...font(400, 16) },
});
