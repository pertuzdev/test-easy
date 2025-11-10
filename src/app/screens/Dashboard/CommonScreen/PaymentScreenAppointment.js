import React, { useEffect, useMemo, useState } from 'react';
import { ImageBackground, StyleSheet, Text, View, ScrollView, Image } from 'react-native';
import getSymbolFromCurrency from 'currency-symbol-map';
import { useTranslation } from 'react-i18next';

// utils
import { colors, hp, pixel, font, COUPON_TRANSACTION_TYPE } from '../../../utils';
// components
import CommonHeader from '../../../components/CommonHeader';
import DateTimeDetails from '../../../components/PaymentComponent/DateTimeDetails';
import AtmDetailsCard from '../../../components/PaymentComponent/AtmDetailsCard';
import showAlert from '../../../components/ErrorPages/CommingSoom';
import SelectCardModal from '../../../components/PaymentComponent/SelectCardModal';
import CouponsDetails from '../../../components/PaymentComponent/CouponsDetails';
import LoadingModal from '../../../components/Loders/LoadingModal';
import GoogleMapSelectDoctorAddress from '../../../components/PaymentComponent/GoogleMapSelectDoctorAddress';
import CartBottom from '../labsPharmacy/CartBottom';
// redux
import { useDispatch, useSelector } from 'react-redux';
import { setAppointmentTimeDetails } from '../../../redux/Appointment/AppointmentSlice';
import { setSelectedCoupon } from '../../../redux/LoginSignup/LoginSignupSlice';
// services
import { goBack, navigate } from '../../../navigation/RouterServices';
import usePayment from '../../../services/ScreenAPI/usePayment';
// assets
import { ErrorItem, HomeHeaderBackground } from '../../../../assets/image';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';
import { convertFromUSD } from '../../../utils/arrayTransform';

function PaymentScreenAppointment() {
  const [loading, setLoading] = useState(false);
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { selectCoupon } = useSelector((store) => store.loginSignupReducer);
  const { selectDoctor } = useSelector((store) => store.userAppointmentReducer);
  const [specelitesName, setSpecelitesName] = useState('');
  const { fullObject } = useSelector((store) => store.dashboardReducer);
  const { appointmentTimeDetails } = useSelector((store) => store.userAppointmentReducer);
  const [subTotalAmount ] = useState(
    appointmentTimeDetails?.checkoutData?.regular_price
  );
  const [checkoutData] = useState(appointmentTimeDetails?.checkoutData);
  const [totalAmount ] = useState(
    appointmentTimeDetails?.planAmoutObj?.totalAmount
  );
  const [currency] = useState(
    getSymbolFromCurrency(appointmentTimeDetails?.planAmoutObj?.currency)
  );
  const [couponDiscount, setCouponDiscount] = useState('0.00');
  const { defaultAtmCard } = useSelector((store) => store.loginSignupReducer);
  const [cardModal, setCardModal] = useState(false);
  const {
    title,
    pageTitle,
    companyAvatar,
    isShowCompany,
    isShowPaymentOption,
    isShowCalender,
    isShowAddress,
  } = usePayment();

  useEffect(() => {
    if (Array.isArray(selectDoctor?.specialties) && selectDoctor?.specialties.length > 0) {
      selectDoctor?.specialties.map((item) => {
        if (specelitesName.trim() != '') {
          setSpecelitesName(specelitesName + ', ' + item?.name);
        } else {
          setSpecelitesName(item?.name);
        }
      });
    }
  }, []);

  useEffect(() => {
    const validatesCouponDiscount = async () => {
      if (selectCoupon) {
        if (selectCoupon?.data?.type === 'percentage') {
          const newSubtotal = Number(subTotalAmount * (1 - Number(selectCoupon?.data?.amount) / 100)).toFixed(2);

          setCouponDiscount(newSubtotal === 0 ? subTotalAmount : (subTotalAmount - newSubtotal).toFixed(2));
        }

        if (selectCoupon?.data?.type === 'amount') {
          const discount_amount = convertFromUSD(Number(selectCoupon?.data?.amount || 0), appointmentTimeDetails?.planAmoutObj?.currency);
          const newSubTotalAmount = Number(subTotalAmount - (discount_amount)) < 0 ? 0.0 : Number(subTotalAmount - (discount_amount)).toFixed(2);

          setCouponDiscount(newSubTotalAmount === 0 ? subTotalAmount : (subTotalAmount - newSubTotalAmount).toFixed(2));
        }
      } else {
        setCouponDiscount(0.0);
      }
    };

    validatesCouponDiscount();
  }, [selectCoupon]);

  async function nextPaymentOnPress() {
    setLoading(true);
    try {
      if (defaultAtmCard === null) {
        showAlert(t('alert.payment_card_alert_heading'), t('alert.payment_card_alert_message'));
        return;
      }
      setLoading(false);
      navigate('LoadingLottieCheckout');
    } catch (e) {
      firebase.crashlytics().log('PaymentScreenAppointment.js nextPaymentOnPress() error');
      firebase.crashlytics().recordError(e);
      setLoading(false);
    } finally {
      setLoading(false);
    }
  }

  const calculateTotal = useMemo(() => {
    const amountTotal = Number(totalAmount - couponDiscount).toFixed(2);
    return amountTotal < 0 ? Number(0).toFixed(2) : amountTotal;
  }, [couponDiscount, totalAmount]);

  return (
    <View style={styles.container}>
      <SelectCardModal
        isModalVisible={cardModal}
        onClose={() => setCardModal(false)}
        sethideCarModel={setCardModal}
      />
      <ImageBackground
        source={HomeHeaderBackground}
        style={styles.containerStyleBox}
        resizeMode="cover"
      >
        <CommonHeader
          title={!fullObject.isBilling ? selectDoctor?.full_name : fullObject?.text}
          showTitleDescription={fullObject.isBilling ? fullObject?.type : specelitesName}
          centerTitleColor={{ color: fullObject?.titleColor }}
          subDescStyle={{ color: fullObject?.titleColor }}
          backIconColor={fullObject?.titleColor}
          onBackPress={() => dispatch(setSelectedCoupon({}))}
        />
      </ImageBackground>
      <ScrollView style={styles.scrollContainerBox} showsVerticalScrollIndicator={false}>
        <View style={styles.contentContainer}>
          <Text style={styles.sectionTitle}>{pageTitle}</Text>
          {isShowCompany && (
            <View style={styles.doctorDetailsContainer}>
              <Image
                source={companyAvatar ? { uri: companyAvatar } : ErrorItem}
                style={styles.avatarPlaceholder}
              />
              <View style={styles.doctorInfoContainer}>
                <Text style={styles.doctorName} numberOfLines={1}>
                  {title}
                </Text>
                <Text style={styles.doctorDescription} numberOfLines={1}>
                  {fullObject.isBilling ? fullObject?.type : specelitesName}
                </Text>
              </View>
            </View>
          )}
          <View style={styles.detailsSection}>
            {isShowCalender && (
              <DateTimeDetails
                onArrowPress={() => {
                  goBack();
                  dispatch(setSelectedCoupon({}));
                }}
              />
            )}

            {isShowAddress && <GoogleMapSelectDoctorAddress />}

            {isShowPaymentOption && (
              <AtmDetailsCard
                showArrowIcon
                onArrowPress={() => {
                  navigate('PaymentMethod');
                }}
              />
            )}

            <CouponsDetails
              type={COUPON_TRANSACTION_TYPE.APPOINTMENT}
            />
          </View>
          <View style={styles.amountSection}>
            <View style={styles.amountRow}>
              <Text style={styles.amountLabel}>{t('subtotal')}</Text>
              <Text style={styles.amountValue}>{currency + subTotalAmount}</Text>
            </View>
            <View style={styles.amountRow}>
              <Text style={styles.amountLabel}>{t('easyMd_discount')}</Text>
              <Text style={styles.amountValue}>
                {checkoutData?.hasSubscription ?
                  `-${currency}${Number(subTotalAmount - totalAmount).toFixed(2)}` :
                  '-0.00'}
              </Text>
            </View>
            <View style={styles.amountRow}>
              <Text style={styles.amountLabel}>{t('coupon_discount')}</Text>
              <Text style={styles.amountValue}>
                {`-${currency}${Number(couponDiscount).toFixed(2)}`}
              </Text>
            </View>
          </View>
          <View style={styles.totalAmountContainer}>
            <Text style={styles.totalLabel}>{t('total')}</Text>
            <Text style={styles.totalValue}>
              {currency} {calculateTotal}
            </Text>
          </View>
        </View>
        <CartBottom
          title={t('primary_Button.pay_now')}
          onPress={async () => {
            dispatch(
              setAppointmentTimeDetails({
                ...appointmentTimeDetails,
                planAmoutObj: {
                  totalAmount: totalAmount,
                },
              })
            );
            nextPaymentOnPress();
          }}
        />
      </ScrollView>

      <LoadingModal visible={loading} />
    </View>
  );
}

export default PaymentScreenAppointment;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colors.transparentColor,
  },
  containerStyleBox: {
    height: hp(125),
    width: '100%',
    paddingBottom: 10,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  scrollContainerBox: {
    backgroundColor: colors.backgroundColor,
    width: '100%',
    height: '100%',
  },
  contentContainer: {
    paddingBottom: 200,
    padding: 20,
  },
  sectionTitle: {
    ...font(600, 16, colors.primaryColor1),
    marginBottom: 20,
  },
  doctorDetailsContainer: {
    flexDirection: 'row',
    gap: 15,
    marginBottom: 20,
  },
  avatarPlaceholder: {
    height: pixel(48),
    width: pixel(48),
    borderRadius: pixel(48),
    backgroundColor: colors.descriptionColor,
  },
  doctorInfoContainer: {
    gap: 5,
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
  },
  doctorName: {
    ...font(600, 14, colors.primaryColor1),
  },
  doctorDescription: {
    ...font(400, 12, colors.subTextColor),
  },
  detailsSection: {
    width: '100%',
  },
  amountSection: {
    width: '100%',
    borderTopWidth: 0.5,
    borderBottomWidth: 0.5,
    padding: 10,
    gap: 10,
    borderColor: colors.descriptionColor,
    paddingVertical: 20,
    marginBottom: 15,
  },
  amountRow: {
    width: '100%',
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  amountLabel: {
    ...font(400, 14, colors.primaryColor1),
  },
  amountValue: {
    ...font(400, 14, colors.descriptionColor),
  },
  totalAmountContainer: {
    width: '100%',
    justifyContent: 'space-between',
    flexDirection: 'row',
    paddingHorizontal: 10,
  },
  totalLabel: {
    ...font(600, 14, colors.primaryColor1),
  },
  totalValue: {
    ...font(600, 14, colors.descriptionColor),
  },
});
