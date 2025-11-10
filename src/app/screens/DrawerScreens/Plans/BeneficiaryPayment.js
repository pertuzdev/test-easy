import { SafeAreaView, View } from 'react-native';
import React, { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView } from 'react-native-virtualized-view';
import getSymbolFromCurrency from 'currency-symbol-map';
// Components
import CommonHeader from '../../../components/CommonHeader';
import AtmDetailsCard from '../../../components/PaymentComponent/AtmDetailsCard';
import { PaymentInvoiceSummary } from '../../../components';
import SelectCardModal from '../../../components/PaymentComponent/SelectCardModal';
import CouponsDetails from '../../../components/PaymentComponent/CouponsDetails';
import CartBottom from '../../Dashboard/labsPharmacy/CartBottom';
import LoadingModal from '../../../components/Loders/LoadingModal';
import showAlert from '../../../components/ErrorPages/CommingSoom';
// utils
import { colors, COUPON_TRANSACTION_TYPE, hp, wp } from '../../../utils';
import { notify } from '../../../utils/notifications';
// redux
import { useDispatch, useSelector } from 'react-redux';
// routes
import { navigate } from '../../../navigation/RouterServices';
import { setSelectedCoupon } from '../../../redux/LoginSignup/LoginSignupSlice';
// services
import { doBeneficiaryPayment } from '../../../services/ScreenAPI/PaymentAPI';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';
import { convertFromUSD } from '../../../utils/arrayTransform';

export default function BeneficiaryPayment() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { beneficiary } = useSelector((store) => store.dashboardReducer);
  const { token, defaultAtmCard, selectCoupon } = useSelector((store) => store.loginSignupReducer);

  const [cardModal, setCardModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [totalAmount] = useState(beneficiary?.total);
  const [couponDiscount, setCouponDiscount] = useState('0.00');

  async function payBeneficiary() {
    if (!defaultAtmCard || defaultAtmCard === null) {
      showAlert(t('alert.payment_card__alert_heading'), t('alert.payment_card__alert_message'));
    } else {
      setLoading(true);
      try {
        await doBeneficiaryPayment({
          token,
          quantity: beneficiary?.quantity,
          amount: parseInt(beneficiary?.total, 10),
          cardToken: defaultAtmCard?.card_token,
          coupon: selectCoupon?.couponValue,
        });
        dispatch(setSelectedCoupon({}));
        navigate('Plans');
        navigate('Beneficiary');
      } catch (error) {
        notify({ type: 'error', title: t('notify.beneficiary_payment_failed') });
        firebase.crashlytics().log('BeneficiaryPayment payBeneficiary() error');
        firebase.crashlytics().recordError(error);
      } finally {
        setLoading(false);
      }
    }
  }

  useEffect(() => {
    const validatesCouponDiscount = async () => {
      if (selectCoupon) {
        if (selectCoupon?.data?.type === 'percentage') {
          const newSubtotal = Number(totalAmount * (1 - Number(selectCoupon?.data?.amount) / 100)).toFixed(2);

          setCouponDiscount(newSubtotal === 0 ? totalAmount : (totalAmount - newSubtotal).toFixed(2));
        }

        if (selectCoupon?.data?.type === 'amount') {
          const discount_amount = convertFromUSD(Number(selectCoupon?.data?.amount || 0), 'USD');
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
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.whiteColor, paddingTop: hp(40) }}>
      <SelectCardModal
        isModalVisible={cardModal}
        onClose={() => setCardModal(false)}
        sethideCardModal={(val) => setCardModal(val)}
      />
      <CommonHeader
        title={t('plan.new_beneficiary')}
        onBackPress={() => dispatch(setSelectedCoupon({}))}
      />

      <ScrollView>
        <View style={{ paddingHorizontal: wp(17), gap: 20, paddingTop: hp(40) }}>
          <AtmDetailsCard showArrowIcon onArrowPress={() => navigate('PaymentMethod')} />
          <CouponsDetails
            type={COUPON_TRANSACTION_TYPE.BENEFICIARY}
          />
          <PaymentInvoiceSummary
            subTotal={beneficiary?.subTotal}
            discount={couponDiscount}
            shipping={0}
            showShipping={false}
            total={calculateTotal}
            currency={getSymbolFromCurrency('USD')}
          />
        </View>
      </ScrollView>
      <CartBottom
        title={t('primary_Button.pay_now')}
        onPress={() => {
          payBeneficiary();
        }}
      />
      <LoadingModal visible={loading} />
    </SafeAreaView>
  );
}
