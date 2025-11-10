import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, View, Animated } from 'react-native';
import LottieView from 'lottie-react-native';
import Video from 'react-native-video';
// components
import { CloseIconCircle, PrimaryButton } from '../../../components';
// utils
import { colors, hp, font, wp, pixel } from '../../../utils';
// assets
import { MeditaLottie } from '../../../../assets';
// routes
import { goBack } from '../../../navigation/RouterServices';
import { useTranslation } from 'react-i18next';

export default function Medita() {
  const ref = useRef(null);
  const { t } = useTranslation();

  const Message = [
    t('meditation.welcome_message'),
    ' ',
    ' ',
    ' ',
    t('meditation.inhale'),
    t('meditation.hold'),
    t('meditation.exhale'),
    t('meditation.repeat'),
    t('meditation.inhale'),
    t('meditation.exhale'),
    t('meditation.once_more'),
    t('meditation.inhale'),
    t('meditation.exhale'),
    t('meditation.enjoy'),
  ];

  const MessageDiscription = [
    t('meditation.relax_description'),
    t('meditation.private_space_description'),
    t('meditation.focus_description'),
    t('meditation.attention_description'),
  ];

  const ButtonTitle = [
    t('meditation.start_button'),
    t('meditation.next_button'),
    t('meditation.done_button'),
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const isSevenAndTen = currentIndex == 7 || currentIndex == 10;

  useEffect(() => {
    if (currentIndex === 14) {
      goBack();
    }
  }, [currentIndex]);

  const fadeAnims = Array.from({ length: 15 }).map(() => {
    return useRef(new Animated.Value(0)).current;
  });

  const [btnOpacityAnimation, setBtnOpacityAnimation] = useState(fadeAnims[0]);

  function animate(animation1, animation2, currentScreen) {
    Animated.timing(animation1, {
      toValue: 0,
      duration: 1000,
      useNativeDriver: true,
    }).start();

    Animated.timing(animation2, {
      toValue: 1,
      duration: 3000,
      useNativeDriver: true,
    }).start();

    setBtnOpacityAnimation(animation2);
  }

  useEffect(() => {
    Animated.timing(fadeAnims[0], {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
    Animated.timing(fadeAnims[1], {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, []);

  useEffect(() => {
    ref?.current?.play();
    animate(fadeAnims[currentIndex], fadeAnims[currentIndex + 1], currentIndex + 1);
  }, [currentIndex]);

  return (
    <View style={{ flex: 1, backgroundColor: colors.transparentColor }}>
      <Video
        source={require('./sound.mp3')}
        style={{ display: 'none' }}
        ignoreSilentSwitch={'ignore'}
        resizeMode={'contain'}
        repeat={true}
      />
      <LottieView
        ref={ref}
        loop
        autoPlay={false}
        source={MeditaLottie}
        style={{ flex: 1, position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }}
        resizeMode="cover"
      />
      <View style={{ paddingHorizontal: wp(17), flex: 1, alignItems: 'center', marginTop: 55 }}>
        <CloseIconCircle
          iconColor={colors.primaryColor1}
          onPress={() => goBack()}
          containerStyle={{
            backgroundColor: colors.boxColor,
            borderWidth: 0.1,
            alignSelf: 'flex-end',
            height: pixel(30),
            width: pixel(30),
          }}
        />
        {currentIndex <= 3 ? (
          <Animated.View
            style={{
              alignSelf: 'flex-start',
              paddingTop: hp(50),
              opacity: btnOpacityAnimation,
              gap: 10,
              width: '90%',
            }}
          >
            <Text style={{ ...font(600, 28, colors.primaryColor1) }}>{Message[currentIndex]}</Text>
            <Text style={{ ...font(400, 14, colors.descriptionColor) }}>
              {MessageDiscription[currentIndex]}
            </Text>
          </Animated.View>
        ) : (
          <Animated.View
            style={{
              flex: 1,
              alignItems: 'center',
              paddingTop: hp(200),
              opacity: btnOpacityAnimation,
              gap: 5,
            }}
          >
            <Text
              style={{
                ...font(
                  isSevenAndTen ? 400 : 600,
                  isSevenAndTen ? 14 : 28,
                  isSevenAndTen ? colors.descriptionColor : colors.primaryColor1
                ),
                textAlign: 'center',
              }}
            >
              {Message[currentIndex]}
            </Text>
            {currentIndex == 13 ? (
              <Text
                style={{
                  ...font(400, 14, colors.descriptionColor),
                  textAlign: 'center',
                }}
              >
                {t('meditation.message_all_temporal')}
              </Text>
            ) : null}
          </Animated.View>
        )}
        <PrimaryButton
          buttonStyles={{
            backgroundColor: colors.whiteColor,
            borderWidth: 1,
            borderColor: colors.primaryColor1,
            position: 'absolute',
            bottom: hp(100),
            opacity: btnOpacityAnimation,
          }}
          textStyles={{ ...font(400, 14) }}
          title={
            currentIndex != 0 && currentIndex > 2
              ? ButtonTitle[2]
              : currentIndex == 0
                ? ButtonTitle[0]
                : ButtonTitle[1]
          }
          onPress={() => {
            setCurrentIndex(currentIndex + 1),
              animate(fadeAnims[currentIndex], fadeAnims[currentIndex + 1], currentIndex + 1);
          }}
        />
      </View>
    </View>
  );
}
