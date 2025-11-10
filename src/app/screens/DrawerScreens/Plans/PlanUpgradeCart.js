import { SafeAreaView, StyleSheet, Text, View, Image, BackHandler } from 'react-native';
import React, { useEffect, useMemo, useState } from 'react';
import CommonHeader from '../../../components/CommonHeader';
import { colors, COUPON_TRANSACTION_TYPE, font, hp, pixel, wp } from '../../../utils';
import { useTranslation } from 'react-i18next';
import { goBack, navigate } from '../../../navigation/RouterServices';
import { PaymentInvoiceSummary } from '../../../components';
import { useDispatch, useSelector } from 'react-redux';
import { setBeneficiary, setPlanCart } from '../../../redux/Dashboard/DashboardSlice';
import getSymbolFromCurrency from 'currency-symbol-map';
import AtmDetailsCard from '../../../components/PaymentComponent/AtmDetailsCard';
import SelectCardModal from '../../../components/PaymentComponent/SelectCardModal';
import CouponsDetails from '../../../components/PaymentComponent/CouponsDetails';
import { ScrollView } from 'react-native-virtualized-view';
import CartBottom from '../../Dashboard/labsPharmacy/CartBottom';
import { upgradePlan } from '../../../services/ScreenAPI/PlansAPI';
import { PurchasePlanLottie } from '../../../../assets';
import { GetPersonalInfo } from '../../../services/ScreenAPI/PersonalInfoAPI';
import { setSelectedCoupon, setUserData } from '../../../redux/LoginSignup/LoginSignupSlice';
import LoadingModal from '../../../components/Loders/LoadingModal';

import { ErrorItem } from '../../../../assets/image';
import showAlert from '../../../components/ErrorPages/CommingSoom';
import { useFocusEffect } from '@react-navigation/core';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';
import { convertFromUSD } from '../../../utils/arrayTransform';

export default function PlanUpgradeCart() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [cardModal, setCardModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const { planCart } = useSelector((store) => store.dashboardReducer);
  const { token, defaultAtmCard, selectCoupon } = useSelector((store) => store.loginSignupReducer);
  const cartItems = {
    id: '1',
    name: 'Plan ' + planCart?.item?.name + ' EasyMd...',
    price: planCart?.upgradePlanDetails?.price,
    quantity: 1,
    currency: 'USD',
    easy_price: planCart?.upgradePlanDetails?.amount_to_charge,
  };
  const [totalAmount] = useState(cartItems?.easy_price);
  const [couponDiscount, setCouponDiscount] = useState('0.00');

  // get the personal info
  async function GetInfo() {
    try {
      const response = await GetPersonalInfo({ token });
      await Promise.all([dispatch(setUserData(response?.data?.user))]);
    } catch (error) {
      firebase.crashlytics().log('get data failed ProfileData error');
      firebase.crashlytics().recordError(error);
    }
  }

  async function planPayment() {
    setLoading(true);

    try {
      if (defaultAtmCard === null) {
        showAlert(
          'Seleccionar tarjeta',
          'Seleccione la tarjeta de cajero automático para continuar'
        );
        return;
      }
      await upgradePlan({
        token,
        card_token: defaultAtmCard?.card_token,
        planId: planCart?.item?.id,
        currency: 'USD',
        period: planCart?.duration,
        coupon: selectCoupon?.couponValue,
      });

      goBack();
      dispatch(setSelectedCoupon({}));
      GetInfo();
      navigate('LottieContainer', { lottieFile: PurchasePlanLottie, navigateTo: 'Plans' });
    } catch (error) {
      firebase.crashlytics().log('plan upgrade payment failed');
      firebase.crashlytics().recordError(error);
    } finally {
      setLoading(false);
    }
  }
  useFocusEffect(
    React.useCallback(() => {
      const onBackPress = () => {
        dispatch(setPlanCart(null));
        goBack();
        return true;
      };

      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        onBackPress,
      );
      return () => backHandler.remove();
    }, [dispatch])
  );

  useEffect(() => {
    const validatesCouponDiscount = async () => {
      if (selectCoupon) {
        if (selectCoupon?.data?.type === 'percentage') {
          const newSubtotal = Number(totalAmount * (1 - Number(selectCoupon?.data?.amount) / 100)).toFixed(2);

          setCouponDiscount(newSubtotal === 0 ? totalAmount : (totalAmount - newSubtotal).toFixed(2));
        }

        if (selectCoupon?.data?.type === 'amount') {
          const discount_amount = convertFromUSD(Number(selectCoupon?.data?.amount || 0), cartItems?.currency);
          const newSubTotalAmount = Number(totalAmount - (discount_amount)) < 0 ? 0.0 : Number(totalAmount - (discount_amount)).toFixed(2);

          setCouponDiscount(newSubTotalAmount === 0 ? totalAmount : (totalAmount - newSubTotalAmount).toFixed(2));
        }
      } else {
        setCouponDiscount(0.0);
      }
    };

    validatesCouponDiscount();
  }, [selectCoupon]);

  const calculateTotal = useMemo(() => {
    const amountTotal = Number(totalAmount - couponDiscount).toFixed(2);
    return amountTotal < 0 ? Number(0).toFixed(2) : amountTotal;
  }, [couponDiscount, totalAmount]);

  return (
    <SafeAreaView
      style={{ flex: 1, gap: 20, backgroundColor: colors.backgroundColor, paddingTop: hp(40) }}
    >
      <SelectCardModal
        isModalVisible={cardModal}
        onClose={() => setCardModal(false)}
        sethideCardModal={(val) => setCardModal(val)}
      />

      <CommonHeader
        title={'Mejora de plan'}
        onBackPress={() => {
          dispatch(setSelectedCoupon({})), dispatch(setPlanCart(null));
        }}
      />
      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        <View style={{ paddingHorizontal: wp(17), gap: 20, paddingBottom: hp(200) }}>
          <Text style={{ ...font(600, 16, colors.primaryColor1) }}>{t('plan.summary_order')}</Text>
          <PlanUpgradeCartItem
            item={cartItems}
            decrementTap={() => {
              dispatch(setBeneficiary(null));
              goBack();
            }}
            title={planCart?.upgradePlanDetails?.plan_to_upgrade || ''}
            onTapChange={(newQuantity) => handleQuantityChange(cartItems?.id, newQuantity)}
          />
          <AtmDetailsCard showArrowIcon onArrowPress={() => navigate('PaymentMethod')} />

          <CouponsDetails
            type={COUPON_TRANSACTION_TYPE.UPGRADE}
          />

          <PaymentInvoiceSummary
            showShipping={false}
            currency={getSymbolFromCurrency(cartItems?.currency)}
            subTotal={cartItems?.easy_price}
            discount={couponDiscount}
            total={calculateTotal}
          />
        </View>
        <CartBottom
          title={'Pagar ahora'}
          onPress={() => {
            planPayment();
          }}
        />
      </ScrollView>
      <LoadingModal visible={loading} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  cartContainer: {
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.descriptionColor,
    gap: hp(15),
    paddingVertical: 10,
  },
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  dateBox: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 10 },
  dateTextStyle: { ...font(400, 16, colors.primaryColor1) },
  downIconStyle: {
    color: colors.primaryColor1,
    fontSize: pixel(25),
  },
  bottomButton: {
    height: hp(140),
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 9,
    elevation: 5,
    backgroundColor: colors.mainColor,
    alignItems: 'center',
    position: 'absolute',
    bottom: 0,
  },
  container: {
    width: '100%',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.mainColor,
    padding: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  detailsContainer: {
    gap: 10,
    width: '90%',
  },
  titleText: {
    ...font(600, 14, colors.primaryColor1),
  },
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
    minWidth: wp(30),
    maxWidth: wp(60),
    textAlign: 'center',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export const PlanUpgradeCartItem = ({
  item,
  incrementTap,
  decrementTap,
  onTapChange,
  title = 'Plus',
}) => {
  const { t } = useTranslation();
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
          {t('plan_upgrade_cart.upgrade_to_plan', { plan: title })}
        </Text>
        <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 10 }}>
          <Text style={styles.itemPrice}>
            {currency} {item?.easy_price} *
          </Text>
          <Text
            style={{
              ...font(600, 14, colors.descriptionColor),
              textDecorationLine: 'line-through',
            }}
          >
            {currency} {item?.price}
          </Text>
        </View>
        <Text style={[styles.itemText, { ...font(400, 12, colors.descriptionColor) }]}>
          {t('plan_upgrade_cart.amount_left')}
        </Text>
      </View>
    </View>
  );
};
