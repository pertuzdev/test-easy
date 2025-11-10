import React, { useEffect, useRef } from 'react';
import { TouchableOpacity, SafeAreaView, StyleSheet, Text } from 'react-native';

import { SignUp1Lottie } from '../../../assets';
import LottieView from 'lottie-react-native';
import { goBack, navigate } from '../../navigation/RouterServices';
import { GenericIcon } from '../../components';
import { colors, hp, pixel, font, wp } from '../../utils';

const WelcomeScreen = () => {
  const ref = useRef(null);

  useEffect(() => {
    ref?.current?.play();
  }, []);

  const handleAnimationEnd = () => {
    goBack();
    navigate('Signup');
  };

  return (
    <>
      <TouchableOpacity style={styles.buttonContainer} onPress={handleAnimationEnd}>
        <Text style={{ ...font(600, 18, colors.descriptionColor), marginBottom: hp(4) }}>
          Saltar
        </Text>
        <GenericIcon name={'chevron-right'} style={styles.icon} isMaterialCommunityIcons={true} />
      </TouchableOpacity>
      <SafeAreaView style={styles.container}>
        <LottieView
          ref={ref}
          loop={false}
          autoPlay={false}
          source={SignUp1Lottie}
          style={styles.animation}
          resizeMode="cover"
          onAnimationFinish={handleAnimationEnd}
        />
      </SafeAreaView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  buttonContainer: {
    height: hp(42),
    flexDirection: 'row',
    position: 'absolute',
    right: wp(15),
    top: hp(50),
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 100,
  },
  icon: {
    fontSize: pixel(32),
    color: colors.descriptionColor,
  },
  animation: {
    flex: 1,
  },
});

export default WelcomeScreen;
