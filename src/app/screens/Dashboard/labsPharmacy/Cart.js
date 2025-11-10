// Cart.js
import React, { useEffect, useState } from 'react';
import { View, ImageBackground, StyleSheet } from 'react-native';
// Components
import CartItems from './CartItems';
import CommonHeader from '../../../components/CommonHeader';
import { colors, hp } from '../../../utils';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { setColor, setFullObject, setImageURl } from '../../../redux/Dashboard/DashboardSlice';
import { screenMappingsMerchent } from '../../../utils/getMerchant';

const Cart = () => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { imageUrl, fullObject } = useSelector((store) => store.dashboardReducer);
  const { cartCompany } = useSelector((store) => store.cartReducer);
  const [companyType, setCompanyType] = useState();

  function setUniversalImageDetails(type) {
    const screenMapping = screenMappingsMerchent[type];
    if (screenMapping) {
      const { color, imageUrl, lottieFile, loadingLottie, title } = screenMapping;
      dispatch(setColor(color));
      dispatch(setImageURl(imageUrl));
      dispatch(setFullObject({ ...fullObject, lottieFile, loadingLottie, title }));
    }
  }
  useEffect(() => {
    setCompanyType(fullObject.type);
    setUniversalImageDetails(cartCompany?.type);
  }, []);
  return (
    <View style={styles.container}>
      <ImageBackground source={imageUrl} style={styles.contanerStyleBox} resizeMode="cover">
        <CommonHeader
          title={t('Cart.trolley')}
          showTitleDescription={cartCompany?.name}
          centerTitleColor={{ color: fullObject?.titleColor }}
          subDescStyle={{ color: fullObject?.titleColor }}
          backIconColor={fullObject?.titleColor}
          onBackPress={() => {
            setUniversalImageDetails(companyType);
          }}
        />
      </ImageBackground>
      <CartItems />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.whiteColor,
  },
  contanerStyleBox: {
    height: hp(125),
    width: '100%',
    paddingBottom: 5,
    backgroundColor: colors.whiteColor,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
});

export default Cart;
