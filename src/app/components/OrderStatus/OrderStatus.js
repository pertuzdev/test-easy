import React, { useEffect, useRef, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  SafeAreaView,
  FlatList,
  ImageBackground,
  Linking,
} from 'react-native';
import StepIndicator from 'react-native-step-indicator';
import { ScrollView } from 'react-native-virtualized-view';
import { useTranslation } from 'react-i18next';
// Utils
import { colors, pixel, font, hp, wp, dimens, ORDER_STATUS } from '../../utils';
// Components
import PrimaryButton from '../PrimaryButton';

import AddressContainer from '../AddressContainer';
import AtmDetailsCard from '../PaymentComponent/AtmDetailsCard';
import PaymentInvoiceSummary from '../ServiceCommonComponent/PaymentInvoiceSummary';

// Assets
import { Cancel, OrderTick, ScooterCourier } from '../../../assets/icons';
import {
  ClinicasBackground,
  ErrorItem,
  FisioterapiaBackground,
  LaboratoriosBackground,
  OdontologiaBackground,
  PharmacyBackground,
  WellnessBackground,
} from '../../../assets/image';
import LottieView from 'lottie-react-native';
import { SandTimer } from '../../../assets';
import { useSelector } from 'react-redux';
import getSymbolFromCurrency from 'currency-symbol-map';
import { CloseIconCircle } from '../CommonUseIcon';
import { goBack, navigate } from '../../navigation/RouterServices';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import { supportContactUrl } from '../../services/supportContact';
import { transactionDetails } from '../../services/ScreenAPI/PaymentAPI';
import LoadingModal from '../Loders/LoadingModal';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';

dayjs.extend(customParseFormat);

export default function OrderStatus() {
  const { orderDetails } = useSelector((store) => store.orderReducer);
  const { token } = useSelector((store) => store.loginSignupReducer);
  const ref = useRef(null);
  const [orderStatus, setOrderStatus] = useState();
  const [paymentDetails, setPaymentDetails] = useState();
  const [loading, setLoading] = useState(false);
  // Order details
  const getTime = dayjs(orderDetails?.created_at).format('hh:mm A');
  const currency = getSymbolFromCurrency(orderDetails?.currency);
  const isPharmaAndWellness =
    orderDetails?.company?.type === 0 || orderDetails?.company?.type === 4;
  // Delievery details
  const pickuptime_ = orderDetails?.delivery
    ? (orderDetails?.delivery?.pickup_time).split(' ')
    : null;
  const pickuptime = pickuptime_
    ? dayjs(pickuptime_[pickuptime_.length - 1], 'HH:mm:ss').format('HH:mm')
    : null;
  const delivery_time_ = orderDetails?.delivery
    ? (orderDetails?.delivery?.delivery_time).split(' ')
    : null;
  const delivery_time = delivery_time_
    ? dayjs(delivery_time_[delivery_time_.length - 1], 'HH:mm:ss').format('HH:mm')
    : null;

  async function getTransactionDetails() {
    setLoading(true);
    try {
      const res = await transactionDetails({ token, transactionId: orderDetails?.transaction });
      setPaymentDetails(res?.data?.data?.payment_methods[0]);
    } catch (error) {
      firebase.crashlytics().log('fetch transaction details failed');
      firebase.crashlytics().recordError(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getTransactionDetails();
    ref?.current?.play();
    trackingStatus(orderDetails?.status);
  }, []);

  const { t } = useTranslation();

  const labels = [
    t('order_status.preparation'),
    t('order_status.on_the_way'),
    t('order_status.received'),
  ];

  async function trackingStatus(status) {
    switch (status) {
      case ORDER_STATUS.PAID:
        setOrderStatus(0);
        break;
      case ORDER_STATUS.READY:
      case ORDER_STATUS.ON_THE_WAY:
        setOrderStatus(1);
        break;
      case ORDER_STATUS.DELIVERED:
        setOrderStatus(2);
        break;
      case ORDER_STATUS.CANCELED:
        setOrderStatus(4);
        break;
      default:
        break;
    }
  }

  const handleStepIndicator = ({ position, stepStatus }) => {
    let component = null;
    switch (position) {
      case 0: {
        component = <Lottiefile status={stepStatus} />;
        break;
      }
      case 1: {
        component = <ScooterCourier />;
        break;
      }
      case 2: {
        component = <OrderTick />;
        break;
      }
      default: {
        break;
      }
    }
    return component;
  };

  // Styles for the step indicator
  const customStyles = {
    stepIndicatorSize: pixel(45),
    currentStepIndicatorSize: pixel(50),
    separatorStrokeWidth: 4,
    currentStepStrokeWidth: 5,
    stepStrokeWidth: 5,
    separatorFinishedColor: colors.mainColor,
    separatorUnFinishedColor: colors.descriptionColor,
    stepStrokeCurrentColor: colors.textInputColor,
    stepStrokeFinishedColor: colors.textInputColor,
    stepStrokeUnFinishedColor: colors.textInputColor,
    stepIndicatorFinishedColor: colors.textInputColor,
    stepIndicatorUnFinishedColor: colors.textInputColor,
    labelFontFamily: 'sona',
    labelAlign: 'center',
    labelSize: 14,
    stepIndicatorLabelFinishedColor: colors.primaryColor1,
    stepIndicatorLabelCurrentColor: colors.primaryColor1,
    currentStepLabelColor: colors.primaryColor1,
  };
  function changeBackground(value) {
    switch (value) {
      case 0:
        return PharmacyBackground;
      case 7:
        return ClinicasBackground;
      case 6:
        return FisioterapiaBackground;
      case 3:
        return OdontologiaBackground;
      case 4:
        return WellnessBackground;
      case 1:
        return LaboratoriosBackground;
      default:
        return WellnessBackground;
    }
  }

  return (
    <ImageBackground
      source={changeBackground(orderDetails?.company?.type)}
      style={styles.container}
      resizeMode="cover"
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        <View
          style={{
            backgroundColor: colors.transparentColor,
            height: hp(150),
            width: '100%',
            flexDirection: 'row',
            justifyContent: 'flex-end',
            alignItems: 'center',
            paddingTop: hp(20),
            paddingRight: 25,
          }}
        >
          <CloseIconCircle
            containerStyle={{ height: hp(34), width: wp(34), backgroundColor: colors.whiteColor }}
            iconSize={pixel(26)}
            onPress={() => goBack()}
          />
        </View>
        <View style={styles.mainContainer}>
          <View style={styles.imageContainer}>
            <Image
              source={
                Array.isArray(orderDetails?.company?.photo) && orderDetails?.company?.photo.length
                  ? { uri: orderDetails?.company?.photo[0].url }
                  : ErrorItem
              }
              style={styles.image}
            />
          </View>
          {/* Order Heading */}
          <Text style={{ ...font(600, 20, colors.primaryColor1), alignSelf: 'center' }}>
            {t('order_status.order')} #MD{orderDetails?.id}
          </Text>

          {!isPharmaAndWellness ? (
            <View>
              <View style={[styles.hDate, { marginBottom: 0 }]}>
                <Text style={[styles.dateItem, { backgroundColor: colors.backgroundColor, ...font(600, 14, colors.primaryColor1) }]}>
                  {t('order_status.billing')}
                </Text>
                <View style={{ flexDirection: 'row', gap: 8 }}>
                  <Text style={styles.dateItem}>
                    {dayjs(orderDetails?.items[0]?.created_at, 'YYYY-MM-DD').format('DD [de] MMMM')}
                  </Text>
                  <Text style={styles.dateItem}>{getTime}</Text>
                </View>
              </View>
              <View style={[styles.hDate, { marginTop: 15 }]}>
                <Text style={[styles.dateItem, { backgroundColor: colors.backgroundColor, ...font(600, 14, colors.primaryColor1) }]}>
                  {t('order_status.date_time')}
                </Text>
                <View style={{ flexDirection: 'row', gap: 8 }}>
                  <Text style={styles.dateItem}>
                    {dayjs(orderDetails?.appointment?.start, 'YYYY-MM-DD').format('DD [de] MMMM')}
                  </Text>
                  <Text style={styles.dateItem}>{dayjs(orderDetails?.appointment?.start).format('hh:mm A')}</Text>
                </View>
              </View>
              <View style={[styles.hDate, { marginTop: 15 }]}>
                <Text style={[styles.dateItem, { backgroundColor: colors.backgroundColor, ...font(600, 14, colors.primaryColor1) }]}>
                  {t('order_status.mode')}
                </Text>
                <View style={{ flexDirection: 'row', gap: 8 }}>
                  <Text style={styles.dateItem}>
                    {orderDetails?.items[0]?.variant?.description ?
                      orderDetails?.items[0]?.variant?.description :
                      t('order_status.in_person')}
                  </Text>
                </View>
              </View>
            </View>
          ) : null}

          {/* Order timing */}
          {orderDetails?.delivery &&
            isPharmaAndWellness &&
            orderDetails?.status !== ORDER_STATUS.CANCELED &&
            orderDetails?.status !== ORDER_STATUS.DELIVERED && (
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={{ ...font(400, 14, colors.descriptionColor) }}>
                  {t('order_status.estimate_arrival')}
                </Text>
                <Text style={{ ...font(600, 20, colors.descriptionColor) }}>
                  {pickuptime} - {delivery_time}
                </Text>
              </View>
            )}
          {/* Step Indicator library */}
          {(orderDetails?.company?.type === 0 || orderDetails?.company?.type === 4) &&
            orderDetails?.status !== ORDER_STATUS.CANCELED && (
              <StepIndicator
                labels={labels}
                stepCount={3}
                currentPosition={orderStatus}
                customStyles={customStyles}
                renderStepIndicator={handleStepIndicator}
              />
            )}

          {(orderDetails?.company?.type === 0 || orderDetails?.company?.type === 4) &&
            orderDetails?.status === ORDER_STATUS.CANCELED && (
              <View style={{ alignItems: 'center' }}>
                <Text style={{ ...font(600, 20, colors.accentColor) }}>{t('order_status.order_cancelled')}</Text>
              </View>
            )}

          {/* Order Button */}
          {isPharmaAndWellness && orderDetails?.delivery?.share_location_url && orderDetails?.status !== 4 && (
            <PrimaryButton
              title={t('primary_Button.track_order')}
              textStyles={{ ...font(400, 16, colors.primaryColor1) }}
              onPress={() => {
                Linking.openURL(orderDetails.delivery.share_location_url);
              }}
            />
          )}

          {((orderDetails?.status === 4) && (orderDetails?.ratings?.length === 0)) && (
            <PrimaryButton
              title={t('primary_Button.rate_order')}
              textStyles={{ ...font(400, 16, colors.primaryColor1) }}
              onPress={() => {
                navigate('RateYourOrder', { type: orderDetails?.company?.type });
              }}
            />
          )}
          <AddressContainer
            showEdit={false}
            name={
              (Boolean(orderDetails?.items?.[0]?.variant) && orderDetails?.items?.[0]?.variant?.name !== 'Presencial')
                ? t('order_status.address')
                : t('address.consult_address')
            }
            address={
              (Boolean(orderDetails?.items?.[0]?.variant) && orderDetails?.items?.[0]?.variant?.name !== 'Presencial')
                ? orderDetails?.address
                : orderDetails?.company?.address || 'Not available'
            }
            containerStyles={{ borderWidth: 0, backgroundColor: colors.boxColor }}
          />
          {paymentDetails ? (
            <AtmDetailsCard
              showArrowIcon={false}
              showContainer
              customCardDetails={paymentDetails}
              containerStyle={{
                borderWidth: 0,
                borderColor: colors.primaryColor1,
                backgroundColor: colors.boxColor,
              }}
            />
          ) : null}

          <Text style={{ ...font(600, 14, colors.primaryColor1) }}>
            {t('order_status.order_details')}
          </Text>
          <FlatList
            data={orderDetails?.items}
            renderItem={({ item }) => {
              return (
                <View style={styles.itemContainer}>
                  <Image
                    source={
                      item?.product?.photo.length > 0
                        ? { uri: item?.product?.photo[0].url }
                        : ErrorItem
                    }
                    style={[styles.itemImage]}
                  />
                  <View style={styles.infoContainer}>
                    <View style={{ flexDirection: 'row' }}>
                      <Text numberOfLines={2} ellipsizeMode="tail" style={styles.productNameText}>
                        {item?.product?.name}
                      </Text>
                    </View>
                    <View style={styles.priceContainer}>
                      <Text style={{ ...font(600, 14, colors.primaryColor1) }}>
                        {currency} {item?.price}
                      </Text>
                    </View>
                  </View>
                  <View style={styles.quantityContainer}>
                    <Text style={styles.quantityContainerText}>
                      <Cancel height={8} width={8} />
                      {item?.quantity}
                    </Text>
                  </View>
                </View>
              );
            }}
          />
          <PaymentInvoiceSummary
            currency={getSymbolFromCurrency(orderDetails?.currency)}
            subTotal={orderDetails?.subtotal}
            discount={orderDetails?.discount || 0}
            showShipping={!(orderDetails?.shipping == 0)}
            shipping={Number(orderDetails?.shipping).toFixed(2)}
            total={orderDetails?.total}
          />

          <PrimaryButton
            title={t('primary_Button.contact_support')}
            buttonStyles={{
              backgroundColor: colors.whiteColor,
              borderWidth: 1,
              borderColor: colors.primaryColor1,
            }}
            onPress={() => {
              supportContactUrl();
            }}
            textStyles={{ ...font(400, 16, colors.primaryColor1) }}
          />
        </View>
        {/* </View> */}
      </ScrollView>
      <LoadingModal visible={loading} colorStlye={{ backgroundColor: colors.whiteColor }} />
    </ImageBackground>
  );
}

function Lottiefile({ status }) {
  return (
    <SafeAreaView
      style={{
        flex: 1,
        padding: 0,
        borderRadius: 20,
      }}
    >
      <View style={{ flex: 1, height: 20 }}>
        <LottieView
          loop={true}
          autoPlay={status === 'current' ? true : false}
          source={SandTimer}
          style={{ flex: 1, height: hp(20), width: 20 }}
          resizeMode="cover"
          onAnimationFinish={() => {
            // navigate("OrderStatus");
            // resetRoot("DrawerLoged");
          }}
        />
      </View>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, width: '100%', height: dimens.height },
  mainContainer: {
    backgroundColor: colors.backgroundColor,
    marginTop: hp(40),
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    flex: 1,
    paddingHorizontal: wp(16),
    paddingVertical: hp(20),
    paddingBottom: hp(100),
    gap: hp(20),
  },
  imageContainer: {
    height: pixel(100),
    backgroundColor: 'transparent',
    alignItems: 'center',
    marginTop: '-15%',
  },
  image: {
    height: pixel(100),
    width: pixel(100),
    borderRadius: 500,
    borderWidth: 2,
    borderColor: '#E4ECF2',
  },
  itemImage: { height: hp(72), width: wp(64), borderRadius: 10 },
  quantityContainer: {
    borderWidth: 1,
    padding: 5,
    borderColor: colors.textInputColor,
    borderRadius: 4,
    maxWidth: wp(80),
    maxHeight: hp(30),
    overflow: 'scroll',
  },
  itemContainer: {
    flexDirection: 'row',
    padding: 12,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  infoContainer: { paddingHorizontal: 15, gap: 7 },
  productNameText: { ...font(400, 14, colors.descriptionColor), width: '70%' },
  actualPriceText: {
    ...font(400, 12, colors.descriptionColor),
    textDecorationLine: 'line-through',
  },
  quantityContainerText: { ...font(600, 14, colors.primaryColor1) },
  priceContainer: { flexDirection: 'row', gap: 20, alignItems: 'center' },
  detailContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  imageStyle: { height: pixel(60), width: pixel(60), borderRadius: 500 },
  profileImage: { height: pixel(56), width: pixel(56) },
  hDate: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dateItem: {
    ...font(400, 14, colors.descriptionColor),
    padding: pixel(6),
    borderRadius: 12,
    backgroundColor: colors.boxColor,
  },
});
