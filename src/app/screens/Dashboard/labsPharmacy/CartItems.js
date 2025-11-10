import React, { Fragment, useEffect, useState } from 'react';
import { View, Text, StyleSheet, Alert, ScrollView } from 'react-native';
import { useTranslation } from 'react-i18next';
// Utils
import { wp, hp, colors, font } from '../../../utils';
// router
import { goBack, navigate } from '../../../navigation/RouterServices';
// components
import { PaymentInvoiceSummary } from '../../../components';
import CartBottom from './CartBottom';
import IncrementDecrementItemBox from './IncrementDecrementItemBox';
import AtmDetailsCard from '../../../components/PaymentComponent/AtmDetailsCard';
import { useDispatch, useSelector } from 'react-redux';
import useCart from '../../../services/ScreenAPI/useCart';
import showAlert from '../../../components/ErrorPages/CommingSoom';
import { setDeliveryAmount, setSelectedCoupon } from '../../../redux/LoginSignup/LoginSignupSlice';
import { setUploadedFilesURLS } from '../../../redux/Cart/CartSlice';
import checkDeliveryAvailable from '../../../utils/checkDeliveryAvailable';
import DeliveryNotAvailable from './Component/DeliveryNotAvailable';
import ItemsCardBox from './ItemsCardBox';
import { OneSignal } from 'react-native-onesignal';

const renderItem = (
  item,
  handleIncrement,
  handleDecrement,
  handleQuantityChange,
  handleQuantityChangeVariant,
  handleIncrementVariant,
  handleDecrementVariant
) => {
  if (item?.variants?.length > 0) {
    return (
      <ItemsCardBox
        item={item}
        handleIncrement={handleIncrement}
        handleDecrement={handleDecrement}
        handleQuantityChange={handleQuantityChange}
        handleQuantityChangeVariant={handleQuantityChangeVariant}
        handleIncrementVariant={handleIncrementVariant}
        handleDecrementVariant={handleDecrementVariant} />
    );
  } else {
    return (
      <IncrementDecrementItemBox
        item={item}
        incrementTap={() => {
          handleIncrement(item);
        }}
        decrementTap={() => {
          handleDecrement(item);
        }}
        onTapChange={(newQuantity) => {
          if (newQuantity.trim().length < 5) {handleQuantityChange(item, newQuantity);}
        }}
      />
    );
  }
};

const CartItems = () => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const [isVisible, setIsVisible] = useState(false);
  const { cartItems, cartCompany } = useSelector((store) => store.cartReducer);
  const {
    defaultAtmCard,
    userData,
    deliveryAmount,
    defaultAddress,
  } = useSelector((store) => store.loginSignupReducer);
  const {
    quantityIncDescCart,
    addQuantityOnChange,
    subtotal,
    discount,
    amount,
    currency,
    quantityIncDescVariantCart,
    addQuantityOnChangeVariant,
    searchDelivery,
  } = useCart();

  const onClose = () => setIsVisible(false);
  const onOpen = () => setIsVisible(true);

  const handleQuantityChange = (item, newQuantity) => {
    if (item?.price > 0) {
      addQuantityOnChange(item, newQuantity);
    }
  };

  const handleQuantityChangeVariant = (item, newQuantity, variant_id) => {
    if (item?.price > 0) {
      addQuantityOnChangeVariant(item, newQuantity, variant_id);
    }
  };

  const handleIncrement = (item) => {
    if (item?.price > 0) {
      let timestamp = Math.floor(Date.now() / 1000);
      OneSignal.User.addTags({
        cart_update: `${timestamp}`,
        product_name: `${item?.name}`,
        product_id: `${item?.id}`,
        product_image: `${item?.photo?.[0]?.url}`,
      });
      quantityIncDescCart(item, 1);
    }
  };

  const handleIncrementVariant = (item, variant_id) => {
    quantityIncDescVariantCart(item, variant_id, 1);
  };

  const handleDecrement = (item) => {
    if (item?.quantity > 1) {
      quantityIncDescCart(item, -1);
    } else if (item?.quantity == 1) {
      quantityIncDescCart(item, -1, true);
    } else {
      quantityIncDescCart(item, 0, true);
    }
  };

  const handleDecrementVariant = (item, variant_id) => {
    quantityIncDescVariantCart(item, variant_id, -1);
  };

  useEffect(() => {
    if (Array.isArray(cartItems) && cartItems.length <= 0) {
      OneSignal.User.removeTags(['cart_update', 'product_name', 'product_id']);
      goBack();
    }
  }, [cartItems]);

  async function removeAppliedData() {
    await Promise.all[
      (dispatch(setSelectedCoupon({})),
        dispatch(setDeliveryAmount(null)),
        dispatch(setUploadedFilesURLS([])))
    ];
  }

  async function getDeliveryData() {
    if (defaultAddress) {
      const data = await searchDelivery(cartCompany, defaultAddress);
      if (data !== null) {
        dispatch(setDeliveryAmount(data?.data?.price?.total));
      } else {
        dispatch(setDeliveryAmount(null));
      }
    }
  }

  useEffect(() => {
    if (
      [0, 2, 4].includes(cartCompany?.type) && Number(cartCompany?.shipping || 0) === 0
    ) {
      getDeliveryData();
    } else {
      dispatch(setDeliveryAmount(cartCompany?.shipping ?? 0.0));
    }
  }, [deliveryAmount]);

  async function checkQuantity() {
    let isValidQuantity = false;
    cartItems.forEach((selectItem) => {
      if ([0, 4, 1].includes(selectItem?.company?.type)) {
        if (selectItem?.variants?.length > 0) {
          const quantity = selectItem?.variants.reduce((acc, variant) => acc + (variant.quantity || 0), 0);

          if (quantity === 0 && selectItem?.quantity < 1) {
            isValidQuantity = false;
          }
        } else if (selectItem?.quantity < 1) {
          isValidQuantity = false;
        }
      } else if (selectItem?.quantity < 1) {
        isValidQuantity = false;
      }
      isValidQuantity = true;
    });

    if (!isValidQuantity) {
      Alert.alert('Advertencia...', 'Por favor ingrese una cantidad válida.');
      return false;
    } else {
      return true;
    }
  }

  return (
    <>
      <DeliveryNotAvailable visibile={isVisible} onClose={onClose} />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={{ ...font(600, 16, colors.primaryColor1), paddingVertical: 20 }}>
          {t('Cart.summary_Order')}
        </Text>
        {cartItems.map((item) => (
          <Fragment key={item.id}>{
            renderItem(
              item,
              handleIncrement,
              handleDecrement,
              handleQuantityChange,
              handleQuantityChangeVariant,
              handleIncrementVariant,
              handleDecrementVariant
            )}
          </Fragment>
        ))}
        {cartCompany?.type === 8 && (
          <AtmDetailsCard
            showArrowIcon
            onArrowPress={() => {
              navigate('PaymentMethod');
            }}
          />
        )}
        <View style={styles.summaryContainer}>
          <PaymentInvoiceSummary
            subTotal={Number(subtotal || 0).toFixed(2)}
            discount={Number(discount || 0).toFixed(2)}
            shipping={Number(deliveryAmount || 0).toFixed(2)}
            total={Number(amount || 0).toFixed(2)}
            currency={currency}
          />
        </View>
      </ScrollView>
      <CartBottom
        title={cartCompany?.type === 8 ? t('Cart.pay_now') : t('Cart.Confirm_order')}
        onPress={async () => {
          if (await checkQuantity()) {
            if (cartCompany?.type === 8 && defaultAtmCard === null && !defaultAtmCard) {
              showAlert(
                'Seleccionar tarjeta',
                'Seleccione la tarjeta de cajero automático para continuar'
              );
              return;
            }
            if (cartCompany?.type === 8) {
              navigate('LoadingLottieCheckout');
            } else if (cartCompany?.type === 0 || cartCompany?.type === 4) {
              if (!checkDeliveryAvailable(cartCompany?.type, userData?.timezone)) {
                onOpen();
                return;
              }
              await removeAppliedData();
              navigate('PaymentScreen');
            } else {
              navigate('SingleScheduleCalender');
            }
          }
        }}
      />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.whiteColor,
    paddingHorizontal: 15,
    flexGrow: 1,
  },
  flatlistContainer: {
    padding: 16,
  },
  cartItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.mainColor,
    padding: 16,
    borderRadius: 8,
  },
  productImage: {
    width: wp(63),
    height: hp(72),
    resizeMode: 'contain',
    marginRight: 16,
  },
  itemDetails: {
    flex: 1,
  },
  itemText: {
    ...font(400, 14),
    color: '#5D6C70',
  },
  itemPrice: {
    ...font(600, 16),
    // color: '#5D6C70',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  button: {
    // backgroundColor: '#003970',
    backgroundColor: colors.boxColor,
    borderRadius: 16,
    // paddingHorizontal: 16,
    // paddingVertical: 8,
    marginHorizontal: 8,
    width: wp(30),
    height: hp(30),
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    ...font(400, 20),
  },
  quantityText: {
    ...font(600, 20),
    // backgroundColor: colors.boxColor,
    borderRadius: 4,
    paddingHorizontal: 4,
    paddingVertical: 2,
    // marginHorizontal: 4,
    borderColor: colors.boxColor,
    borderWidth: 1,
    height: hp(30),

    justifyContent: 'center',
    alignItems: 'center',
  },
  summaryContainer: {
    paddingBottom: 250,
  },
  summaryText: {
    justifyContent: 'space-between',
    ...font(400, 14, colors.primaryColor1),
    marginBottom: 8,
  },
  valueTextStyle: {
    ...font(400, 14, colors.descriptionColor),
  },
  confirmButton: {
    backgroundColor: colors.mainColor,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmButtonText: {
    color: '#003970',
    ...font(600, 18),
  },
  bottomText: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    padding: 5,
  },
  line: {
    borderTopWidth: 0.5,
    borderColor: colors.descriptionColor,
    marginBottom: 15,
  },
});

export default CartItems;
