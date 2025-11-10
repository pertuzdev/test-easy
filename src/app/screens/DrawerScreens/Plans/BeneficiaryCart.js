import { SafeAreaView, StyleSheet, Text, TextInput, View } from 'react-native';
import React, { useState } from 'react';
import CommonHeader from '../../../components/CommonHeader';
import { colors, font, hp, pixel, wp } from '../../../utils';
import { useTranslation } from 'react-i18next';
import { goBack, navigate } from '../../../navigation/RouterServices';
import { CustomCircleIcon, PaymentInvoiceSummary } from '../../../components';
import { useDispatch, useSelector } from 'react-redux';
import { setBeneficiary } from '../../../redux/Dashboard/DashboardSlice';
import getSymbolFromCurrency from 'currency-symbol-map';
import SelectCardModal from '../../../components/PaymentComponent/SelectCardModal';
import { ScrollView } from 'react-native-virtualized-view';
import CartBottom from '../../Dashboard/labsPharmacy/CartBottom';
import { Image } from 'react-native';
import { ErrorItem } from '../../../../assets/image';

export default function BeneficieryCart() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [cardModal, setCardModal] = useState(false);
  const { beneficiary } = useSelector((store) => store.dashboardReducer);
  const [cartItems, setCartItems] = useState({
    id: '1',
    name: 'Nuevo Beneficiary...',
    price: 3,
    quantity: 1,
    currency: 'USD',
  });
  const handleIncrement = () => {
    setCartItems((prevItem) => ({
      ...prevItem,
      quantity: prevItem.quantity + 1,
      price: prevItem.price + 3,
    }));
  };

  const handleDecrement = () => {
    setCartItems((prevItem) => ({
      ...prevItem,
      quantity: Math.max(1, prevItem.quantity - 1), // Ensure quantity does not go below 1
      price: prevItem.price - 3,
    }));
  };

  return (
    <SafeAreaView
      style={{ flex: 1, gap: 20, backgroundColor: colors.backgroundColor, paddingTop: hp(40) }}
    >
      <SelectCardModal
        isModalVisible={cardModal}
        onClose={() => setCardModal(false)}
        sethideCarModel={setCardModal}
      />
      <CommonHeader title={t('plan.new_beneficiary')} />
      <ScrollView style={{ flex: 1 }}>
        <View style={{ paddingHorizontal: wp(17), gap: 20, paddingBottom: hp(200) }}>
          <Text style={{ ...font(600, 16, colors.primaryColor1) }}>{t('plan.summary_order')}</Text>
          <BeneficiaryCartItem
            item={cartItems}
            // incrementTap={() => handleIncrement(cartItems.quantity)}
            decrementTap={() => {
              if (cartItems.quantity == 1) {
                dispatch(setBeneficiary(null));
                goBack();
              } else {
                handleDecrement(cartItems.quantity);
              }
            }}
            onTapChange={(newQuantity) => handleQuantityChange(cartItems?.id, newQuantity)}
          />

          <PaymentInvoiceSummary
            currency={getSymbolFromCurrency(cartItems?.currency)}
            subTotal={cartItems?.price}
            showDiscount={false}
            showShipping={false}
            discount={cartItems?.discount || 0.0}
            shipping={cartItems?.shipping || 0}
            total={cartItems?.price}
          />
        </View>
      </ScrollView>
      <CartBottom
        title={'Pagar ahora'}
        onPress={() => {
          dispatch(
            setBeneficiary({
              ...beneficiary,
              subTotal: cartItems?.price,
              total: cartItems?.price,
              quantity: cartItems?.quantity,
            })
          ),
            navigate('BeneficiaryPayment');
        }}
      />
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

export const BeneficiaryCartItem = ({ item, incrementTap, decrementTap, onTapChange }) => {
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

        <Text style={styles.itemPrice}>
          {currency} {item?.price}
        </Text>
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
          editable={false}
        />
        {/* <CustomCircleIcon
          iconName={"plus"}
          onPress={incrementTap}
          iconColor={colors.whiteColor}
          containerStyle={{ backgroundColor: colors.primaryColor1 }}
        /> */}
      </View>
    </View>
  );
};
