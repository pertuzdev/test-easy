// ImageScreen.js
import React, { useEffect, useRef } from 'react';
import { View } from 'react-native';
import LottieView from 'lottie-react-native';
import { SafeAreaView } from 'react-native';
import { SignUp2Lottie } from '../../../../assets';
import { goBack, navigate } from '../../../navigation/RouterServices';

const AfterSignupBaner = () => {
  const ref = useRef(null);
  useEffect(() => {
    ref?.current?.play();
  }, []);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ flex: 1, padding: 0, backgroundColor: 'transparent' }}>
        <LottieView
          ref={ref}
          loop={false}
          autoPlay={false}
          source={SignUp2Lottie}
          style={{ flex: 1 }}
          resizeMode="cover"
          onAnimationFinish={() => {
            goBack();
            navigate('AccountProfile');
          }}
        />
      </View>
    </SafeAreaView>
  );
};

export default AfterSignupBaner;
