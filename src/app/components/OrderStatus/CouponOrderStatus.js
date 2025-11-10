import React from 'react';
import { StyleSheet, Text, View, Image, FlatList } from 'react-native';
import { ScrollView } from 'react-native-virtualized-view';
import { useTranslation } from 'react-i18next';
// Utils
import { colors, pixel, font, hp, wp } from '../../utils';
// Components
import PrimaryButton from '../PrimaryButton';
import PaymentInvoiceSummary from '../ServiceCommonComponent/PaymentInvoiceSummary';
// Assets
import { Cancel } from '../../../assets/icons';
import { ErrorItem } from '../../../assets/image';
import { useSelector } from 'react-redux';
import getSymbolFromCurrency from 'currency-symbol-map';
import { CloseIconCircle } from '../CommonUseIcon';
import { goBack } from '../../navigation/RouterServices';
import { supportContactUrl } from '../../services/supportContact';

export default function CouponOrderStatus() {
  const { orderDetails } = useSelector((store) => store.orderReducer);
  const currency = getSymbolFromCurrency(orderDetails?.currency);
  const { t } = useTranslation();

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      style={{ backgroundColor: colors.backgroundColor }}
    >
      <View
        style={[
          styles.container,
          {
            backgroundColor: '#3399FF',
          },
        ]}
      >
        <View style={styles.couponOrderStatuStyleBox}>
          <CloseIconCircle
            containerStyle={styles.closeCirckeBoxStyle}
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
            {t('order_status.order')} #{orderDetails?.id}
          </Text>

          <Text style={{ ...font(600, 14, colors.primaryColor1) }}>
            {t('order_status.order_heading')}
          </Text>

          {/* Order Button */}
          {/* <PrimaryButton
            title={t("primary_Button.dounload_your_coupon")}
            textStyles={{ ...font(400, 16, colors.primaryColor1) }}
            onPress={() => {
              showAlert();
            }}
          /> */}

          <FlatList
            data={orderDetails?.items}
            renderItem={({ item }) => {
              return (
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
              );
            }}
          />
          <PaymentInvoiceSummary
            subTotal={orderDetails?.subtotal}
            showShipping={false}
            total={orderDetails?.total}
            currency={getSymbolFromCurrency(orderDetails?.company?.currency) || 'C$'}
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
          <View style={{ paddingBottom: hp(100) }} />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  closeCirckeBoxStyle: {
    height: hp(34),
    width: wp(34),
    marginTop: 20,
    backgroundColor: colors.whiteColor,
  },
  couponOrderStatuStyleBox: {
    backgroundColor: '#3399FF',
    height: '20%',
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingRight: 25,
  },
  container: { flex: 1 },
  mainContainer: {
    backgroundColor: colors.backgroundColor,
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
  image: { height: pixel(100), width: pixel(100), borderRadius: 500 },
  itemImage: { height: hp(72), width: wp(64), borderRadius: 10 },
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
});
