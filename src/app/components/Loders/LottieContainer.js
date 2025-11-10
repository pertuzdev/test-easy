import React, { useRef, useEffect } from 'react';
import { BackHandler, StyleSheet, Text, View } from 'react-native';
import LottieView from 'lottie-react-native';
import { goBack, navigate, resetRoot } from '../../navigation/RouterServices';
import { useSelector } from 'react-redux';

export default function LottieContainer({ route }) {
  const ref = useRef(null);
  const { lottieFile, navigateTo } = route.params;
  const { fullObject } = useSelector((store) => store.dashboardReducer);

  useEffect(() => {
    const handleBackPress = () => {
      return true;
    };
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      handleBackPress,
    );

    // Play the animation
    ref?.current?.play();
    // Clean up the event listener when the component unmounts
    return () => backHandler.remove();
  }, []);

  return (
    <View style={{ flex: 1, padding: 0, backgroundColor: 'transparent' }}>
      <LottieView
        ref={ref}
        loop={false}
        autoPlay={false}
        source={lottieFile || fullObject?.lottieFile}
        style={{ flex: 1 }}
        resizeMode="cover"
        onAnimationFinish={() => {
          if (navigateTo === 'Specelist') {
            resetRoot('DrawerLoged');
            setTimeout(() => {
              navigate('Notification');
            }, 100);
          } else if (navigateTo === 'DrawerLoged') {
            resetRoot(navigateTo);
          } else if (navigateTo === 'OrderStatus') {
            resetRoot('DrawerLoged');
            setTimeout(() => {
              navigate('Notification');
              setTimeout(() => {
                navigate('OrderStatus');
              }, 50);
            }, 100);
          } else if (navigateTo === 'CouponOrderStatus') {
            resetRoot('DrawerLoged');
            setTimeout(() => {
              navigate('Notification');
              setTimeout(() => {
                navigate('CouponOrderStatus');
              }, 50);
            }, 100);
          } else {
            goBack();
            navigate(navigateTo);
          }
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({});
