import React, { useEffect, useState } from 'react';
import {
  ImageBackground,
  StyleSheet,
  Text,
  View,
  ScrollView,
  Image,
  BackHandler,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { useFocusEffect } from '@react-navigation/native';
// utils
import { colors, hp, pixel, font, COUPON_TRANSACTION_TYPE } from '../../../utils';
// components
import CommonHeader from '../../../components/CommonHeader';
import DateTimeDetails from '../../../components/PaymentComponent/DateTimeDetails';
import AtmDetailsCard from '../../../components/PaymentComponent/AtmDetailsCard';
import GoogleMapAddres from '../../../components/PaymentComponent/GoogleMapAddress';
import ContactNumber from '../../../components/PaymentComponent/ContactNumber.js';
import showAlert from '../../../components/ErrorPages/CommingSoom';
import SelectCardModal from '../../../components/PaymentComponent/SelectCardModal';
import LoadingModal from '../../../components/Loders/LoadingModal';
import CouponsDetails from '../../../components/PaymentComponent/CouponsDetails';
import FileMedicalInfoUpload from '../../../components/PaymentComponent/FileMedicalInfoUpload';
import CompanyAddress from '../../../components/PaymentComponent/CompanyAddress';
import CartBottom from '../labsPharmacy/CartBottom';
import {
  GetPersonalInfo,
} from '../../../services/ScreenAPI/PersonalInfoAPI';
// redux
import { useDispatch, useSelector } from 'react-redux';
import { setDeliveryAmount, setSelectedCoupon } from '../../../redux/LoginSignup/LoginSignupSlice';
import { setUploadedFilesURLS } from '../../../redux/Cart/CartSlice';
// routes
import { goBack, navigate } from '../../../navigation/RouterServices';
// services
import useCart from '../../../services/ScreenAPI/useCart';
import usePayment from '../../../services/ScreenAPI/usePayment';
// assets
import { ErrorItem } from '../../../../assets/image';
import DeliveryNotAvailable from '../labsPharmacy/Component/DeliveryNotAvailable';
import checkDeliveryAvailable from '../../../utils/checkDeliveryAvailable';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';

function PaymentScreen() {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const { imageUrl, fullObject } = useSelector((store) => store.dashboardReducer);
  const { cartCompany, uploadedFilesURLS } = useSelector((store) => store.cartReducer);
  const {
    token,
    defaultAddress,
    defaultAtmCard,
    deliveryAmount,
    userData,
  } = useSelector((store) => store.loginSignupReducer);
  const [cardModal, setCardModal] = useState(false);
  const {
    amount,
    subtotal,
    discount,
    currency,
    searchDelivery,
    pickDocument,
    filesLoading,
    couponDiscount,
  } = useCart();
  const onClose = () => setIsVisible(false);
  const onOpen = () => setIsVisible(true);
  const {
    title,
    subTitle,
    pageTitle,
    companyAvatar,
    isShowCompany,
    isShowFileUpload,
    isShowPaymentOption,
    isShowCalender,
    isShowAddress,
    isInSitu,
    serviceTitle,
    isShowContactNumber,
  } = usePayment();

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

  function removeAppliedData() {
    dispatch(setSelectedCoupon({}));
    dispatch(setDeliveryAmount(null));
    dispatch(setUploadedFilesURLS([]));
  }

  useFocusEffect(
    React.useCallback(() => {
      const onBackPress = () => {
        removeAppliedData();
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
    if (
      [0, 2, 4].includes(cartCompany?.type) && Number(cartCompany?.shipping || 0) === 0
    ) {
      getDeliveryData();
    } else {
      dispatch(setDeliveryAmount(cartCompany?.shipping ?? 0.0));
    }
  }, [defaultAddress]);

  async function nextPaymentOnPress() {
    setLoading(true);

    try {
      const response = await GetPersonalInfo({ token });

      if (isShowContactNumber && !response?.data?.user?.phone_number) {
        showAlert(t('alert.contact_number_alert_heading'), t('alert.contact_number_alert_message'));
        return;
      } else if (
        (cartCompany?.type === 0 || cartCompany?.type === 4 || cartCompany?.type === 1) &&
        isShowAddress && !defaultAddress
      ) {
        showAlert(t('alert.address_alert_heading'), t('alert.address_alert_message'));
        return;
      } else if (!defaultAtmCard) {
        showAlert(t('alert.payment_card_alert_heading'), t('alert.payment_card_alert_message'));
        return;
      }
      if (!checkDeliveryAvailable(cartCompany?.type, userData?.timezone)) {
        onOpen();
        return;
      }

      if (deliveryAmount !== null) {
        navigate('LoadingLottieCheckout');
      } else if (
        [0, 2, 4].includes(cartCompany?.type) && Number(cartCompany?.shipping || 0) === 0
      ) {
        getDeliveryData();
      } else {
        dispatch(setDeliveryAmount(cartCompany?.shipping ?? 0.0));
      }
    } catch (e) {
      firebase.crashlytics().log('nextPaymentOnPress() error');
      firebase.crashlytics().recordError(e);
      setLoading(false);
    } finally {
      setLoading(false);
    }
  }

  const calculateTotal = () => {
    if (couponDiscount > 0) {
      return (amount - couponDiscount).toFixed(2);
    } else {
      return amount.toFixed(2);
    }
  };

  return (
    <View style={styles.container}>
      <DeliveryNotAvailable visibile={isVisible} onClose={onClose} />
      <SelectCardModal
        isModalVisible={cardModal}
        onClose={() => setCardModal(false)}
        sethideCardModal={(val) => setCardModal(val)}
      />
      <ImageBackground source={imageUrl} style={styles.containerStyleBox} resizeMode="cover">
        <CommonHeader
          title={title}
          showTitleDescription={subTitle}
          centerTitleColor={{ color: fullObject?.titleColor }}
          subDescStyle={{ color: fullObject?.titleColor }}
          backIconColor={fullObject?.titleColor}
          onBackPress={() => {
            removeAppliedData();
          }}
        />
      </ImageBackground>
      <ScrollView style={styles.scrollContainerBox} showsVerticalScrollIndicator={false}>
        <View style={{ padding: 20 }}>
          <View style={styles.contentContainer}>
            <Text style={styles.sectionTitle}>{pageTitle}</Text>
            {isShowCompany && (
              <View style={styles.doctorDetailsContainer}>
                <Image
                  source={companyAvatar ? { uri: companyAvatar?.url } : ErrorItem}
                  style={styles.avatarPlaceholder}
                />
                <View style={styles.doctorInfoContainer}>
                  <Text style={styles.doctorName} numberOfLines={1}>
                    {title}
                  </Text>
                  <Text style={styles.doctorDescription} numberOfLines={1}>
                    {serviceTitle}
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

              {isShowAddress && [0, 4, 1].includes(cartCompany?.type) && (
                <GoogleMapAddres />
              )}

              {isShowAddress && (
                isInSitu ? (
                  <GoogleMapAddres />
                ) : ![0, 4, 1].includes(cartCompany?.type) && (
                  <CompanyAddress />
                )
              )}

              {isShowContactNumber && (
                <ContactNumber />
              )}

              {isShowFileUpload && (
                <FileMedicalInfoUpload
                  pickDocument={pickDocument}
                  uploadedFilesURLS={uploadedFilesURLS}
                  filesLoading={filesLoading}
                />
              )}
              {isShowPaymentOption && (
                <AtmDetailsCard
                  showArrowIcon
                  onArrowPress={() => {
                    navigate('PaymentMethod');
                  }}
                />
              )}

              <CouponsDetails
                type={COUPON_TRANSACTION_TYPE.MERCHANT}
              />
            </View>
            <View style={styles.amountSection}>
              <View style={styles.amountRow}>
                <Text style={styles.amountLabel}>{t('subtotal')}</Text>
                <Text style={styles.amountValue}>
                  {currency} {Number(subtotal || 0).toFixed(2)}
                </Text>
              </View>
              {deliveryAmount !== null && deliveryAmount > 0 ? (
                <View style={styles.amountRow}>
                  <Text style={styles.amountLabel}>{t('shipping')}</Text>
                  <Text style={styles.amountValue}>
                    {currency} {Number(deliveryAmount).toFixed(2)}
                  </Text>
                </View>
              ) : null}
              <View style={styles.amountRow}>
                <Text style={styles.amountLabel}>{t('easyMd_discount')}</Text>
                <Text style={styles.amountValue}>
                  -{currency} {Number(discount || 0).toFixed(2)}
                </Text>
              </View>
              <View style={styles.amountRow}>
                <Text style={styles.amountLabel}>{t('coupon_discount')}</Text>
                <Text style={styles.amountValue}>
                  -{currency} {Number(couponDiscount).toFixed(2)}
                </Text>
              </View>
            </View>
            <View style={styles.totalAmountContainer}>
              <Text style={styles.totalLabel}>{t('total')}</Text>
              <Text style={styles.totalValue}>
                {currency} {calculateTotal()}
              </Text>
            </View>
          </View>
        </View>
        <CartBottom
          title={t('primary_Button.pay_now')}
          onPress={async () => {
            nextPaymentOnPress();
          }}
        />
      </ScrollView>

      <LoadingModal visible={loading} />
    </View>
  );
}

export default PaymentScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colors.backgroundColor,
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
