import React from 'react';
import { Image, ImageBackground, Text, View } from 'react-native';
// assets
import { OrderDelievered, PharmacyBackground, WellnessBackground } from '../../../assets/image';
import { colors, font, hp, wp, pixel } from '../../utils';
// Components
import PrimaryButton from '../PrimaryButton';
import { CloseIconCircle } from '../CommonUseIcon';
// routes
import { goBack, navigate } from '../../navigation/RouterServices';
// i18n
import { useTranslation } from 'react-i18next';

export default function RateYourOrder({ route }) {
  const { type } = route.params;
  const { t } = useTranslation();

  return (
    <ImageBackground
      source={type == 0 ? PharmacyBackground : WellnessBackground}
      style={{ flex: 1 }}
    >
      <View style={{ paddingTop: hp(50), alignItems: 'flex-end', paddingHorizontal: wp(16) }}>
        <CloseIconCircle
          containerStyle={{ height: hp(34), width: wp(34), backgroundColor: colors.whiteColor }}
          iconSize={pixel(26)}
          onPress={() => goBack()}
        />
      </View>
      <View
        style={{
          alignItems: 'center',
          gap: 20,
          paddingTop: hp(30),
          paddingHorizontal: wp(16),
          flex: 1,
        }}
      >
        <Text style={{ ...font(600, 62, colors.whiteColor) }}>
          {t('rateYourOrder.ready')}
        </Text>
        <Text style={{ ...font(400, 28, colors.whiteColor), width: '50%', textAlign: 'center' }}>
          {t('rateYourOrder.youHaveYourProducts')}
        </Text>
        <Image source={OrderDelievered} style={{ height: hp(264), width: wp(264) }} />
        <PrimaryButton
          title={t('rateYourOrder.rateOrder')}
          onPress={() => navigate('OrderRating', { rating_: {} })}
          buttonStyles={{
            backgroundColor: colors.whiteColor,
            borderColor: colors.primaryColor1,
            borderWidth: 1,
            position: 'absolute',
            bottom: hp(100),
          }}
          textStyles={{ ...font(400, 16) }}
        />
      </View>
    </ImageBackground>
  );
}
