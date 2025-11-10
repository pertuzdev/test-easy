import React, { useEffect, useState } from 'react';
import { Image, StyleSheet, View, Text, FlatList } from 'react-native';
import { transactionDetails } from '../../services/ScreenAPI/PaymentAPI';
import { useSelector } from 'react-redux';
import { colors, hp, pixel, font, wp } from '../../utils';
import { CommonHeader, PaymentInvoiceSummary } from '../../components';
import { ErrorItem } from '../../../assets/image';
import dayjs from 'dayjs';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import { ScrollView } from 'react-native-virtualized-view';
import getSymbolFromCurrency from 'currency-symbol-map';
import { Cancel } from '../../../assets/icons';
import { useTranslation } from 'react-i18next';

dayjs.extend(localizedFormat);

export default function Order() {
  const { t, i18n } = useTranslation();
  dayjs.locale(i18n.language);
  const { orderDetails } = useSelector((store) => store.orderReducer);
  const { defaultAtmCard } = useSelector((store) => store.loginSignupReducer);
  const { token } = useSelector((store) => store.loginSignupReducer);
  const [paymentDetails, setPaymentDetails] = useState();
  const [loading, setLoading] = useState(false);
  const company = orderDetails?.company;

  const getDate = dayjs(orderDetails?.created_at).format('DD');
  const getMonth = dayjs(orderDetails?.created_at).locale(i18n.language).format('MMM').toLowerCase().replace(/^\w/, c => c.toUpperCase()).replace('.', '');
  const getTime = dayjs(orderDetails?.created_at).format('hh:mm A');
  const currency = getSymbolFromCurrency(orderDetails?.currency);

  async function getTransactionDetails() {
    setLoading(true);
    try {
      const res = await transactionDetails({ token, transactionId: orderDetails?.transaction });
      setPaymentDetails(res?.data?.data?.payment_methods[0]);
    } catch (error) {
      console.error('fetch transaction details failed ', error);
    }
  }

  useEffect(() => {
    !paymentDetails && getTransactionDetails();
  }, [paymentDetails]);

  return (
    <View style={styles.container}>
      <CommonHeader title={t('appointment.your_billing')} />
      <ScrollView contentContainerStyle={{ display: 'flex', paddingHorizontal: 15 }}>
        <View style={styles.orderContainer}>
          <View style={styles.orderDetailsContainer}>
            <View style={styles.orderInfoContainer}>
              <Image
                source={
                  Array.isArray(orderDetails?.company?.photo) && orderDetails?.company?.photo.length
                    ? { uri: orderDetails?.company?.photo[0].url }
                    : ErrorItem
                }
                style={styles.avatar}
              />
              <View style={styles.orderInfo}>
                <Text style={styles.orderName} numberOfLines={1}>
                  {company?.name}
                </Text>
                <Text style={{
                  ...font(400, 14, colors.descriptionColor),
                }}>
                  {`${getDate} ${t('of')} ${getMonth} ${getTime}`}
                </Text>
              </View>
            </View>
          </View>
        </View>
        <View style={styles.detailsContainer}>
          <Text style={styles.header}>
            {t('appointment.billing_details')}
          </Text>
          <View style={styles.detailsText}>
            <Text style={styles.descriptionText}>{t('appointment.payment_method')}</Text>
            <Text style={styles.descriptionText}>
              {`${defaultAtmCard?.type?.toLowerCase().replace(/^\w/, c => c.toUpperCase())} **** ${defaultAtmCard?.card_number_mask.slice(-4)}`}
            </Text>
          </View>
          <View style={styles.detailsText}>
            <Text style={styles.descriptionText}>{t('appointment.authorization_number')}</Text>
            <Text style={styles.descriptionText}>{orderDetails?.transaction}</Text>
          </View>
        </View>

        <Text style={[styles.header, { marginTop: 30 }]}>
          {t('appointment.order_details')}
        </Text>
        <FlatList
          data={orderDetails?.items}
          renderItem={({ item }) => {
            return (
              <>
                <View style={styles.itemContainer}>
                  <Image
                    source={item?.product?.photo.length > 0 ? item?.product?.photo[0] : ErrorItem}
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
                        {currency} {item?.product?.price}
                      </Text>

                      <Text style={styles.actualPriceText}>
                        {currency} {item?.product?.price_regular}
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
                <View style={{ width: '100%', borderBottomWidth: 1, borderBottomColor: colors.textInputColor }} />
              </>
            );
          }}
        />
        <PaymentInvoiceSummary
          subTotal={orderDetails?.subtotal}
          showShipping={false}
          total={orderDetails?.total}
          currency={getSymbolFromCurrency(orderDetails?.company?.currency) || 'C$'}
        />
      </ScrollView>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    position: 'relative',
    flex: 1,
    backgroundColor: colors.backgroundColor,
    paddingTop: hp(47),
  },
  orderContainer: {
    // marginVertical: 20,
    backgroundColor: colors.boxColor,
    borderRadius: 10,
    paddingHorizontal: 15,
    marginTop: 10,
  },
  orderDetailsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  avatar: {
    width: pixel(60),
    height: pixel(60),
    borderRadius: pixel(200),
    borderWidth: 2,
    borderColor: '#E4ECF2',
    backgroundColor: colors.descriptionColor,
  },
  orderInfoContainer: {
    flexDirection: 'row',
    shadowColor: '#84898C',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 4,
  },
  orderInfo: {
    marginLeft: wp(10),
    gap: 5,
  },
  orderName: {
    ...font(600, 14, colors.primaryColor1),
    marginBottom: 5,
  },
  header: {
    ...font(600, 14, colors.primaryColor1),
    marginVertical: 10,
  },
  detailsContainer: {
    display: 'flex',
    gap: 10,
  },
  detailsText: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  quantityContainer: {
    borderWidth: 1,
    padding: 5,
    borderColor: colors.textInputColor,
    borderRadius: 4,
    maxWidth: 50,
    maxHeight: 30,
    overflow: 'scroll',
  },
  itemContainer: {
    flexDirection: 'row',
    padding: 12,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  descriptionText: {
    ...font(400, 14, colors.descriptionColor),
  },
  itemImage: { height: hp(72), width: wp(64), borderRadius: 10 },
  infoContainer: { paddingHorizontal: 15, gap: 7 },
  productNameText: { ...font(400, 14, colors.descriptionColor), width: '70%' },
  actualPriceText: {
    ...font(400, 12, colors.descriptionColor),
    textDecorationLine: 'line-through',
  },
  quantityContainerText: { ...font(600, 14, colors.primaryColor1) },
  priceContainer: { flexDirection: 'row', gap: 20, alignItems: 'center' },
});
