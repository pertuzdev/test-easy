import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  FlatList,
  Alert,
  TextInput,
} from 'react-native';
import { wp, hp, font, colors, pixel } from '../../../utils';
import CommonHeader from '../../../components/CommonHeader';
import { useTranslation } from 'react-i18next';
import { GenericIcon, PrimaryButton } from '../../../components';
import { ErrorItem, OfferPlan } from '../../../../assets/image';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import getSymbolFromCurrency from 'currency-symbol-map';
import { navigate } from '../../../navigation/RouterServices';
import FavoriteItem from './Component/FavoriteItem';
import CartIsEmptyOrNot from '../../../components/CartIsEmptyOrNot';
import { useDispatch, useSelector } from 'react-redux';
import { setSelectItem } from '../../../redux/Cart/CartSlice';
import useCart from '../../../services/ScreenAPI/useCart';
import { primaryProductButtonHandle } from '../../../components/Product/cartButtonHandle';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';
import PlusMinusButton from './Component/PlusMinusButton';
import ProductPriceDetails from './Component/ProductPriceDetails';
import ProductPriceVariantsDetails from './Component/ProductPriceVariantsDetails';

const ProductItem = () => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [loadingBuyNow, setLoadingBuyNow] = useState(false);
  const { selectItem } = useSelector((store) => store.cartReducer);
  const { userData } = useSelector((store) => store.loginSignupReducer);
  const currency = getSymbolFromCurrency(selectItem?.currency);
  const { addItemIntoCartSingle, addItemIntoCart } = useCart();
  const regularPrice =
    selectItem.price_regular;
  const price = selectItem.price;

  const handleQuantityChange = (newQuantity) => {
    if (selectItem?.price > 0) {
      if (newQuantity?.trim() !== '') {
        dispatch(setSelectItem({ ...selectItem, quantity: parseInt(newQuantity) }));
      } else {
        dispatch(setSelectItem({ ...selectItem, quantity: '' }));
      }
    }
  };

  const handleIncrement = () => {
    if (selectItem?.price === 0) {
      dispatch(setSelectItem({ ...selectItem, quantity: 1 }));
    } else {
      if (selectItem?.quantity >= 1) {
        dispatch(setSelectItem({ ...selectItem, quantity: selectItem?.quantity + 1 }));
      } else {
        dispatch(setSelectItem({ ...selectItem, quantity: 1 }));
      }
    }
  };

  const decrement = () => {
    dispatch(setSelectItem({ ...selectItem, quantity: selectItem?.quantity - 1 }));
  };

  const handleDecrement = () => {
    if ([0, 4, 1].includes(selectItem?.company?.type)) {
      if (selectItem?.variants?.length > 0) {
        const quantity = selectItem?.variants.reduce((acc, variant) => acc + (variant.quantity || 0), 0);
        if (selectItem?.quantity > 1 || (quantity >= 1 && selectItem?.quantity > 0)) {
          decrement();
        }
      } else if (selectItem?.quantity > 1) {
        decrement();
      }
    } else if (selectItem?.quantity > 1) {
      decrement();
    }
  };

  async function checkQuantity() {
    if ([0, 4, 1].includes(selectItem?.company?.type)) {
      if (selectItem?.variants?.length > 0) {
        const quantity = selectItem?.variants.reduce((acc, variant) => acc + (variant.quantity || 0), 0);

        if (quantity === 0 && selectItem?.quantity < 1) {
          Alert.alert('Advertencia...', 'Por favor ingrese una cantidad válida.');
          return false;
        }
      } else if (selectItem?.quantity < 1) {
        Alert.alert('Advertencia...', 'Por favor ingrese una cantidad válida.');
        return false;
      }
    } else if (selectItem?.quantity < 1) {
      Alert.alert('Advertencia...', 'Por favor ingrese una cantidad válida.');
      return false;
    }
    return true;
  }

  const handleDecrementVariants = (variant_id) => {
    const index = selectItem?.variants.findIndex((variant) => variant.id === variant_id);
    if (selectItem?.variants[index]?.quantity > 0) {
      const newVariants = selectItem?.variants.map((variant, i) => {
        if (i === index) {
          const quantity = variant.quantity || 0;
          return { ...variant, quantity: quantity - 1 };
        }
        return variant;
      });
      dispatch(setSelectItem({ ...selectItem, variants: newVariants }));
    }
  };

  const handleIncrementVariants = (variant_id) => {
    const index = selectItem?.variants.findIndex((variant) => variant.id === variant_id);
    const newVariants = selectItem?.variants.map((variant, i) => {
      if (i === index) {
        const quantity = variant.quantity || 0;
        return { ...variant, quantity: quantity + 1 };
      }
      return variant;
    });
    dispatch(setSelectItem({ ...selectItem, variants: newVariants }));
  };

  const handleQuantityChangeVariants = (variant_id, newQuantity) => {
    const index = selectItem?.variants.findIndex((variant) => variant.id === variant_id);
    if (newQuantity?.trim() !== '') {
      const newVariants = selectItem?.variants.map((variant, i) => {
        if (i === index) {
          return { ...variant, quantity: parseInt(newQuantity) };
        }
        return variant;
      });
      dispatch(setSelectItem({ ...selectItem, variants: newVariants }));
    } else {
      const newVariants = selectItem?.variants.map((variant, i) => {
        if (i === index) {
          return { ...variant, quantity: '' };
        }
        return variant;
      });
      dispatch(setSelectItem({ ...selectItem, variants: newVariants }));
    }
  };

  const getActionsButtonHp = () => {
    if (selectItem?.variants?.length > 0) {
      return hp(65);
    } else {
      return hp(100);
    }
  };

  return (
    <View style={styles.container}>
      <CommonHeader
        onIconTap={() => {
          navigate('Cart');
        }}
        rightIcon={
          [0, 1, 4, 8].includes(selectItem?.company?.type) ? (
            <CartIsEmptyOrNot iconBoxStyle={styles.circleCartIconStyle} />
          ) : (
            false
          )
        }
      />
      <KeyboardAwareScrollView
        contentContainerStyle={styles.mainContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.productContainer}>
          <View style={styles.favoriteIconContainer}>
            <FavoriteItem item={selectItem} />
          </View>
          <FlatList
            horizontal
            data={selectItem?.photo}
            keyExtractor={(item, index) => index.toString()}
            decelerationRate={0.8}
            snapToInterval={wp(380)}
            showsHorizontalScrollIndicator={false}
            bounces={false}
            ListEmptyComponent={
              <Image source={ErrorItem} style={styles.image} resizeMode="cover" />
            }
            renderItem={({ item }) => (
              <Image
                source={item?.url ? { uri: item?.url } : ErrorItem}
                style={styles.image}
                resizeMode="cover"
              />
            )}
          />
        </View>

        <View style={styles.detailsContainer}>
          <View style={styles.textBoxContainer}>
            <View style={[styles.textContainer]}>
              <Text style={{ ...font(600, 20, colors.primaryColor1) }} numberOfLines={2}>
                {selectItem?.name}
              </Text>
            </View>
          </View>
          <Text style={styles.descStyles}>{selectItem?.description}</Text>
          {selectItem?.company?.type === 8 ? (
            <Text style={[styles.descStyles, { color: 'red' }]}>
              {t('coupon.coupon_description')}
            </Text>
          ) : null}

          {[0, 4, 1].includes(selectItem?.company?.type) ? (
            <ProductPriceVariantsDetails
              selectItem={selectItem}
              userData={userData}
              currency={currency}
              regularPrice={regularPrice}
              price={price}
              handleDecrement={handleDecrementVariants}
              handleIncrement={handleIncrementVariants}
              handleQuantityChange={handleQuantityChangeVariants}
              actionChild={
                <PlusMinusButton
                  selectItem={selectItem}
                  handleDecrement={() => handleDecrement()}
                  handleIncrement={() => handleIncrement()}
                  handleQuantityChange={(quantity) => handleQuantityChange(quantity)}
                />
              }
            />
          ) : (
            <ProductPriceDetails
              selectItem={selectItem}
              userData={userData}
              currency={currency}
              regularPrice={regularPrice}
              price={price}
              actionChild={
                <PlusMinusButton
                  selectItem={selectItem}
                  handleDecrement={() => handleDecrement()}
                  handleIncrement={() => handleIncrement()}
                  handleQuantityChange={() => handleQuantityChange()}
                />
              }
            />
          )}

          {!userData?.active_plan && selectItem?.company?.type !== 8 && (
            <TouchableOpacity
              style={styles.doctorDetailsContainer}
              onPress={() => navigate('EasyMdPlans')}
            >
              <Image source={OfferPlan} style={styles.avatarPlaceholder} />
              <View style={styles.doctorInfoContainer}>
                <Text style={styles.doctorName} numberOfLines={1}>
                  {`${t('Cart.offerTitle')} ${(
                    parseFloat(regularPrice) - parseFloat(price)
                  ).toFixed(2)}!`}
                </Text>
                <Text style={styles.doctorDescription} numberOfLines={2}>
                  {t('Cart.offerDescription')}
                </Text>
              </View>
              <View style={styles.arrowContainer}>
                <GenericIcon
                  name={'chevron-right'}
                  style={styles.arrowIcon}
                  isMaterialCommunityIcons={true}
                />
              </View>
            </TouchableOpacity>
          )}

          <View
            style={{
              transform: [
                {
                  translateY:
                    !userData?.active_plan && selectItem?.company?.type !== 8 ? hp(50) : hp(65),
                },
              ],
            }}
          >
            {[0, 4, 1].includes(selectItem?.company?.type) ? (
              <View style={styles.buttonContainer}>
                <PrimaryButton
                  title={t('primary_Button.Add_to_cart')}
                  onPress={async () => {
                    if (await checkQuantity()) {
                      setLoading(true);
                      setTimeout(async () => {
                        try {
                          const check = await addItemIntoCart(selectItem, selectItem?.quantity);
                          if (check) {
                            setTimeout(async () => {
                              await primaryProductButtonHandle(selectItem);
                              setLoading(false);
                            }, 100);
                          } else {
                            setLoading(false);
                          }
                        } catch (e) {
                          setLoading(false);
                          firebase.crashlytics().log('ProductItem addItemIntoCart() error');
                          firebase.crashlytics().recordError(e);
                        }
                      }, 100);
                    }
                  }}
                  loading={loading}
                  buttonStyles={styles.buttonStyles}
                  textStyles={styles.textStyles}
                />

                <PrimaryButton
                  title={t('primary_Button.Buy_now')}
                  onPress={async () => {
                    if (await checkQuantity()) {
                      setLoadingBuyNow(true);
                      setTimeout(async () => {
                        try {
                          await addItemIntoCartSingle(selectItem, selectItem?.quantity);
                          setTimeout(async () => {
                            primaryProductButtonHandle(selectItem);
                            setLoadingBuyNow(false);
                          }, 100);
                        } catch (e) {
                          firebase.crashlytics().log('ProductItem addItemIntoCartSingle() error');
                          firebase.crashlytics().recordError(e);
                          setLoadingBuyNow(false);
                        }
                      }, 100);
                    }
                  }}
                  loading={loadingBuyNow}
                  buttonStyles={styles.buttonStyles1}
                  textStyles={styles.textStyles}
                />
              </View>
            ) : (
              <PrimaryButton
                title={
                  selectItem?.company?.type !== 8
                    ? t('primary_Button.go_appointment')
                    : t('primary_Button.go_for_coupon')
                }
                onPress={async () => {
                  if (await checkQuantity()) {
                    setLoading(true);
                    if (selectItem?.company?.type === 8) {
                      setTimeout(async () => {
                        try {
                          const check = await addItemIntoCart(selectItem, selectItem?.quantity);
                          if (check) {
                            setTimeout(async () => {
                              await primaryProductButtonHandle(selectItem);
                              setLoading(false);
                            }, 100);
                          } else {
                            setLoading(false);
                          }
                        } catch (e) {
                          firebase.crashlytics().log('ProductItem addItemIntoCart() error');
                          firebase.crashlytics().recordError(e);
                          setLoading(false);
                        }
                      }, 100);
                    } else {
                      setTimeout(async () => {
                        try {
                          await addItemIntoCartSingle(selectItem, selectItem?.quantity);
                          setTimeout(async () => {
                            await primaryProductButtonHandle(selectItem);
                            setLoading(false);
                          }, 100);
                        } catch (e) {
                          firebase.crashlytics().log('ProductItem addItemIntoCartSingle() error');
                          firebase.crashlytics().recordError(e);
                          setLoading(false);
                        }
                      }, 100);
                    }
                  }
                }}
                loading={loading}
                buttonStyles={styles.buttonStyles}
                textStyles={styles.textStyles}
              />
            )}
          </View>
        </View>
      </KeyboardAwareScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  arrowContainer: {
    height: pixel(35),
    width: pixel(35),
    borderRadius: pixel(35),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.mainColor,
  },
  arrowIcon: {
    color: colors.primaryColor1,
    fontSize: pixel(30),
  },
  doctorDetailsContainer: {
    flexDirection: 'row',
    gap: 10,
    backgroundColor: colors?.boxColor,
    borderRadius: 10,
    marginTop: 40,
    padding: 10,
    alignItems: 'center',
  },
  doctorInfoContainer: {
    gap: 5,
    width: '70%',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
  },
  doctorName: {
    width: '90%',
    ...font(600, 14, colors.primaryColor1),
  },
  doctorDescription: {
    width: '80%',
    ...font(400, 12, colors.subTextColor),
  },
  avatarPlaceholder: {
    height: pixel(48),
    width: pixel(48),
    borderRadius: pixel(48),
    backgroundColor: colors.descriptionColor,
  },
  shareIconStyle: {
    height: 35,
    backgroundColor: colors.boxColor,
    width: 35,
  },
  itemPriceStyle: {
    ...font(600, 20, colors.pr),
  },
  priceRegularText: {
    ...font(400, 12, colors.descriptionColor),
    textDecorationLine: 'line-through',
  },
  circleCartIconStyle: {
    borderWidth: 1,
    borderColor: colors.mainColor,
    height: 30,
    width: 30,
  },
  container: {
    flex: 1,
    backgroundColor: colors.backgroundColor,
    paddingVertical: hp(45),
  },
  mainContainer: {
    paddingHorizontal: wp(16),
    gap: 24,
    paddingBottom: 100,
  },
  image: {
    width: wp(360),
    height: hp(270),
    marginRight: 20,
    resizeMode: 'contain',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
  },
  detailsContainer: {
    display: 'flex',
    height: '100%',
    paddingHorizontal: wp(10),
    gap: 10,
  },
  quantityContainer: {
    flexDirection: 'row',
  },
  buttonContainer: {
    gap: 10,
  },
  button: {
    backgroundColor: colors.boxColor,
    borderRadius: 16,

    width: wp(30),
    height: hp(30),
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    ...font(400, 16),
    textAlign: 'center',
    color: colors.primaryColor1,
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
    maxWidth: wp(80),
    textAlign: 'center',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonStyles: {
    backgroundColor: colors.mainColor,
    borderColor: colors.primaryColor1,
    borderRadius: 16,
    height: hp(48),
  },
  buttonStyles1: {
    backgroundColor: colors.whiteColor,
    borderColor: colors.primaryColor1,
    borderRadius: 16,
    height: hp(48),

    borderWidth: 1,
  },
  textStyles: {
    ...font(400, 16, colors.primaryColor1),
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: hp(10),
  },
  favoriteIconContainer: {
    position: 'absolute',
    top: hp(10),
    right: 10,
    zIndex: 1,
  },
  favoriteIcon: {
    borderWidth: 1,
    borderRadius: 100,
    borderColor: colors.boxColor,
    backgroundColor: colors.boxColor,
    width: wp(36),
    height: hp(36),
    justifyContent: 'center',
    alignItems: 'center',
  },
  mrp: {
    ...font(400, 12),
    color: colors.descriptionColor,
    padding: 10,
    textAlignVertical: 'center',
    textDecorationLine: 'line-through',
  },
  rate: {
    ...font(600, 20),
    color: colors.primaryColor1,
    textAlign: 'center',
    textAlignVertical: 'center',
  },
  productText: {
    ...font(600, 20),
    color: colors.primaryColor1,
    marginTop: 8,
    width: wp(237),
  },
  productContainer: {
    overflow: 'hidden',
    borderRadius: 12,
  },
  textBoxContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  textContainer: { gap: 12, width: '80%' },
  descStyles: {
    ...font(400, 14, colors.descriptionColor),
  },
  subTitle1: {
    ...font(400, 16, colors.accentColor),
    fontWeight: 'bold',
  },
});

export default ProductItem;
