import React, { useRef, useEffect } from 'react';
import { View } from 'react-native';
import LottieView from 'lottie-react-native';
import { useSelector } from 'react-redux';
import { navigate } from '../../navigation/RouterServices';
import useAppointment from '../../services/ScreenAPI/useAppointment';
import useCart from '../../services/ScreenAPI/useCart';
import { getCompanyTypeString } from '../../utils/arrayTransform';

export default function LoadingLottieCheckout() {
  const { fullObject } = useSelector((store) => store.dashboardReducer);
  const { cartCompany, uploadedFilesURLS } = useSelector((store) => store.cartReducer);
  const { checkout, checkoutCoupon } = useCart();
  const {
    defaultAddress,
    defaultAtmCard,
  } = useSelector(
    (store) => store.loginSignupReducer
  );
  const ref = useRef(null);
  const { createSpecialistAppointment } = useAppointment();

  async function paymentProccedMethod() {
    if (fullObject?.type === 'specialty') {
      await createSpecialistAppointment(fullObject?.type);
    } else if (fullObject?.type === 'general') {
      await createSpecialistAppointment(fullObject?.type);
    } else if (fullObject?.type === 'psychology') {
      await createSpecialistAppointment(fullObject?.type);
    } else if (fullObject?.type === 'pediatric') {
      await createSpecialistAppointment(fullObject?.type);
    } else if (cartCompany?.type === 0 || cartCompany?.type === 4 || cartCompany?.type === 1) {
      const response = await checkout(defaultAtmCard, defaultAddress, uploadedFilesURLS, {
        type: getCompanyTypeString(cartCompany?.type),
      });
      if (response === 'success' && cartCompany?.type === 8) {
        navigate('LottieContainer', { navigateTo: 'CouponOrderStatus' });
      } else if (response === 'success') {
        navigate('LottieContainer', { navigateTo: 'OrderStatus' });
      }
    } else if (cartCompany?.type === 8) {
      const response = await checkoutCoupon(defaultAtmCard);
      if (response === 'success') {
        navigate('LottieContainer', { navigateTo: 'CouponOrderStatus' });
      }
    } else {
      const response = await checkout(defaultAtmCard, defaultAddress, [], { type: 'LABORATORY' });
      if (response === 'success') {navigate('LottieContainer', { navigateTo: 'DrawerLoged' });}
    }
  }

  useEffect(() => {
    ref?.current?.play();
  }, []);

  useEffect(() => {
    setTimeout(() => {
      paymentProccedMethod();
    }, 1500);
  }, []);

  return (
    <View style={{ flex: 1, padding: 0, backgroundColor: 'transparent' }}>
      <LottieView
        ref={ref}
        loop={true}
        autoPlay={true}
        source={fullObject?.loadingLottie}
        style={{ flex: 1 }}
        resizeMode="cover"
      />
    </View>
  );
}
