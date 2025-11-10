import { ImageBackground, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import React from 'react';
// Components
import { CommonHeader, PrimaryButton } from '../../../components';
// Assets
import { VitalsBackground1 } from '../../../../assets/image';
// Utils
import { colors, hp, font, wp } from '../../../utils';
import { navigate } from '../../../navigation/RouterServices';

export default function Vitals2() {
  const { t } = useTranslation();

  function Vitals_Screen2_content() {
    const data = t('vitals2.instructions', { returnObjects: true });

    return (
      <>
        <View style={{ paddingBottom: hp(80), gap: 16, alignItems: 'center' }}>
          <Text style={{ ...font(600, 20, colors.whiteColor) }}>{t('vitals2.title')}</Text>
          {data.map((item, index) => (
            <View key={index} style={{ flexDirection: 'row' }}>
              <Text style={{ ...font(400, 14, colors.backgroundColor) }}>{index + 1 + ' '}.</Text>
              <Text style={{ ...font(400, 14, colors.backgroundColor) }}>{item}</Text>
            </View>
          ))}
        </View>

        <View style={{ paddingBottom: hp(54) }}>
          <Text style={{ ...font(600, 12, colors.backgroundColor) }} />
        </View>

        <PrimaryButton
          title={t('primary_Button.begin')}
          onPress={() => navigate('Vastmindz')}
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
        <Vitals_Screen2_content />
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({});
