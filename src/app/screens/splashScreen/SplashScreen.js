import React, { useEffect, useState, useRef } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import AppIntroSlider from 'react-native-app-intro-slider';
import { useTranslation } from 'react-i18next';
import GenericIcon from '../../components/vector_icon/GenericIcon';
import { navigate } from '../../navigation/RouterServices';
import { colors, font, hp, wp, pixel } from '../../utils';

const SplashScreen = () => {
  const { t } = useTranslation();

  const slides = [
    {
      key: 1,
      text: t('SplashScreen.enjoy_unlimited_consultations'),
      image: require('../../../assets/OnboardingScreen.png'),
      backgroundColor: '#59b2ab',
      textColor: colors.primaryColor1,
    },
    {
      key: 2,
      text: t('SplashScreen.access_a_directory_with_the_best'),
      image: require('../../../assets/OnboardingScreen1.png'),
      backgroundColor: '#febe29',
      textColor: colors.backgroundColor,
    },
    {
      key: 3,
      text: t('SplashScreen.rceive_your_pharmacy'),
      image: require('../../../assets/OnboardingScreen2.png'),
      backgroundColor: '#22bcb5',
      textColor: colors.backgroundColor,
    },
  ];
  const [currentIndex, setCurrentIndex] = useState(0);
  const sliderRef = useRef(null);

  const onSlideChange = (index) => {
    setCurrentIndex(index);
  };
  let interval = null;
  const moveToSlide = (index) => {
    if (sliderRef.current) {
      sliderRef.current.goToSlide(index);
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.slide}>
      <Image source={item.image} style={styles.image} />
      <View style={styles.overlay}>
        <Text style={[styles.text, { color: item.textColor }]}>{item.text}</Text>
      </View>
      <TouchableOpacity
        onPress={() => {
          clearInterval(interval);
          navigate('WelcomeScreen');
        }}
        style={styles.skipBtnStyle}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Text style={styles.skipBtn}>{t('skip')}</Text>
          <GenericIcon
            name={'chevron-right'}
            style={{
              fontSize: pixel(24),
              color: colors.descriptionColor,
            }}
            isMaterialCommunityIcons={true}
          />
        </View>
      </TouchableOpacity>
    </View>
  );

  return (
    <>
      <AppIntroSlider
        ref={sliderRef}
        renderItem={renderItem}
        data={slides}
        dotStyle={styles.dotStyle}
        activeDotStyle={styles.activeDotStyle}
        nextLabel={null}
        doneLabel={null}
        onSlideChange={onSlideChange}
      />
    </>
  );
};

const styles = StyleSheet.create({
  slide: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
    position: 'relative',
  },
  skipBtnStyle: {
    position: 'absolute',
    top: 65,
    right: 16,
  },
  activeDotStyle: {
    backgroundColor: colors.primaryColor1,
    width: wp(10),
    height: hp(10),
    borderRadius: pixel(50),
    marginBottom: 80,
  },
  dotStyle: {
    backgroundColor: colors.whiteColor,
    width: wp(10),
    height: hp(10),
    marginBottom: 80,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
    alignItems: 'flex-start',
    paddingBottom: '25%',
    paddingHorizontal: 30,
  },
  text: {
    ...font(600, 28, colors.skipBtnColor),
    textAlign: 'left',
    marginTop: hp(18),
  },
  skipBtn: {
    ...font(600, 16, colors.descriptionColor),
  },
});

export default SplashScreen;
