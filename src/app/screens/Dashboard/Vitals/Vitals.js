import { ImageBackground, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import React from 'react';
// Components
import { CommonHeader, PrimaryButton } from '../../../components';
// Assets
import { VitalsBackground1 } from '../../../../assets/image';
// Utils
import { colors, hp, font, wp, pixel } from '../../../utils';
import { navigate } from '../../../navigation/RouterServices';
import usePlan from '../../../services/ScreenAPI/usePlan';
import LoadingModal from '../../../components/Loders/LoadingModal';

export default function Vitals() {
  const { t } = useTranslation();
  const { loading } = usePlan();

  function Vitals_Screen1_content() {
    return (
      <>
        <View style={{ paddingBottom: hp(80), gap: 16, alignItems: 'center' }}>
          <Text style={{ ...font(600, 20, colors.whiteColor) }}>{t('vitals.monitor')}</Text>
          <Text style={{ ...font(400, 14, colors.whiteColor) }}>{t('vitals.wellbeing')}</Text>
        </View>

        <View style={{ alignItems: 'center', paddingBottom: hp(54), gap: 8 }}>
          <Text style={{ ...font(600, 12, colors.backgroundColor) }}>
            {t('vitals.disclaimerTitle')}
          </Text>
          <Text
            style={{
              ...font(400, 12, colors.backgroundColor),
              textAlign: 'center',
              lineHeight: pixel(20),
            }}
          >
            {t('vitals.disclaimerText')}
          </Text>
        </View>

        <PrimaryButton
          title={t('primary_Button.following')}
          onPress={() => navigate('Vitals2')}
          buttonStyles={{
            backgroundColor: colors.whiteColor,
            borderWidth: 1,
            borderColor: colors.primaryColor1,
          }}
          textStyles={{ ...font(400, 16, colors.primaryColor1) }}
        />
      </>
    );
  }

  return (
    <ImageBackground source={VitalsBackground1} style={{ flex: 1, paddingTop: hp(40) }}>
      <CommonHeader
        title={t('vitals.header')}
        backIconColor={colors.whiteColor}
        centerTitleColor={{ ...font(600, 14, colors.whiteColor) }}
      />
      <View
        style={{
          flex: 1,
          justifyContent: 'flex-end',
          paddingBottom: hp(100),
          alignItems: 'center',
          paddingHorizontal: wp(32),
        }}
      >
        <Vitals_Screen1_content />
      </View>
      <LoadingModal visible={loading} />
    </ImageBackground>
  );
}
