import {
  StyleSheet,
  Text,
  View,
  ImageBackground,
  TouchableOpacity,
  SafeAreaView,
  FlatList,
} from 'react-native';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { CommonHeader, PrimaryButton } from '../../../components';
import { colors, hp, font, wp } from '../../../utils';
import {
  BloodPressure,
  BreathingFrequency,
  HeartRateBg,
  Oxygen,
  StressEmojiBg,
} from '../../../../assets/image';
import { navigate, pop } from '../../../navigation/RouterServices';

export default function VitalDashboard() {
  const { t } = useTranslation();

  const data = [
    {
      id: 1,
      imageSource: HeartRateBg,
      text: t('vitals.bpm'),
      object: {
        type: 'bpm',
        title: t('vitals.bpm'),
        ext: 'BPM',
      },
    },
    {
      id: 2,
      imageSource: BreathingFrequency,
      text: t('vitals.rr'),
      object: { type: 'rr', title: t('vitals.rr'), ext: 'RPM' },
    },
    {
      id: 3,
      imageSource: Oxygen,
      text: t('vitals.oxygen'),
      object: { type: 'oxygen', title: t('vitals.oxygen'), ext: '%' },
    },
    {
      id: 4,
      imageSource: BloodPressure,
      text: t('vitals.bloodPressure'),
      object: { type: 'diastolic', title: t('vitals.bloodPressure'), ext: 'N/A' },
    },
    {
      id: 5,
      imageSource: StressEmojiBg,
      text: t('vitals.stress'),
      object: { type: 'stress', title: t('vitals.stress'), ext: 'N/A' },
    },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.backgroundColor, paddingTop: hp(40) }}>
      <CommonHeader title={t('vitals.title')} showTitleDescription={t('vitals.history')} />
      <FlatList
        data={data}
        numColumns={3}
        showsVerticalScrollIndicator={false}
        style={{ paddingLeft: 20 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => navigate('VitalsHistory', { objectVitals: item.object })}
          >
            <ImageBackground source={item.imageSource} style={styles.backgroundImage}>
              <Text
                style={{
                  ...font(600, 12, item.color ? item.color : colors.primaryColor1),
                  width: '70%',
                }}
              >
                {item.text}
              </Text>
            </ImageBackground>
          </TouchableOpacity>
        )}
      />
      <View style={{ paddingBottom: hp(100), paddingHorizontal: wp(25) }}>
        <PrimaryButton
          title={t('vitals.readVitals')}
          onPress={() => {
            pop(2), navigate('Vastmindz');
          }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  backgroundImage: {
    height: hp(180),
    width: wp(110),
    marginRight: 12,
    marginVertical: 7.5,
    borderRadius: 10,
    paddingLeft: 7.5,
    paddingRight: 3,
    paddingVertical: 5,
    flexDirection: 'row',
    justifyContent: 'space-between',
    overflow: 'hidden',
    backgroundColor: '#EBEBEB',
  },
});
