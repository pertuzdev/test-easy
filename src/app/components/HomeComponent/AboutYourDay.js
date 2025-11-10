import React from 'react';
import { Image, StyleSheet, TouchableOpacity, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
// Utils
import { colors, font, wp, hp, PremiumPlanData } from '../../utils';
// navigation
import { navigate } from '../../navigation/RouterServices';
// assets
import { Angry, Happy, Normal, Stressed, Sad, MedicalRecord } from '../../../assets/image';
import { useDispatch, useSelector } from 'react-redux';
import PrimaryButton from '../PrimaryButton';
import { ImageBackground } from 'react-native';
import { setFullObject } from '../../redux/Dashboard/DashboardSlice';
import WalkThrough from '../../components/WalkThrough';

const AboutYourDay = () => {
  const dispatch = useDispatch();
  // Localization
  const { t } = useTranslation();
  const { moodValue, latestMoodUpdate } = useSelector(
    (store) => store.aboutYourDayReducer
  );
  const { steps, currentStep } = useSelector((store) => store.WalkTroughReducer);

  const specialistPageData = PremiumPlanData()[2];
  const Data = [
    { id: 1, imageSource: Happy, value: t('mood_tracker.happy') },
    {
      id: 2,
      imageSource: Normal,
      value: t('mood_tracker.normal'),
    },
    {
      id: 3,
      imageSource: Stressed,
      value: t('mood_tracker.stress'),
    },
    { id: 4, imageSource: Sad, value: t('mood_tracker.sad') },
    { id: 5, imageSource: Angry, value: t('mood_tracker.Angry') },
  ];

  function showMoodValue() {
    switch (moodValue) {
      case 1:
        return 5;
      case 2:
        return 4;
      case 3:
        return 3;
      case 4:
        return 2;
      case 5:
        return 1;
      default:
        return 0;
    }
  }

  const getDataForServices = (currentStep) => {
    if (currentStep?.id === 6) {
      return steps?.[5];
    } else if (currentStep?.id === 7) {
      return steps?.[6];
    } else {
      return {
        id: 6,
        isVisible: false,
        isVoid: false,
      };
    }
  };

  return (
    <View style={styles.aboutContainer}>
      <View style={styles.mainContainer}>
        <View style={{ width: '48%' }}>
          <WalkThrough
            data={steps?.[4]}>
            <TouchableOpacity
              onPress={() => {
                dispatch(setFullObject(specialistPageData));
                navigate('SpecialistStart');
              }}
              style={styles.pedometerButton}
            >
              <Text style={[styles.buttonText, { paddingHorizontal: wp(5) }]}>
                {t('about_your_day.specialist_directory')}
              </Text>
              <ImageBackground source={MedicalRecord} style={styles.backgroundImage} />
            </TouchableOpacity>
          </WalkThrough>
        </View>
        {moodValue && latestMoodUpdate ? (
          <View style={{ width: '48%' }}>
            <WalkThrough
              data={getDataForServices(currentStep)}>
              <TouchableOpacity
                style={styles.moodTrackerButton}
                onPress={() => navigate('MoodTracker')}
              >
                <Text style={styles.buttonText}>{t('about_your_day.feeling_status')}</Text>

                <View style={styles.aboutYourDayStyleBox}>
                  <Image
                    source={Data[showMoodValue() - 1]?.imageSource}
                    style={styles.image}
                    resizeMode="contain"
                  />
                  <View style={styles.moodInfoContainer}>
                    <Text style={styles.moodValue}>{Data[showMoodValue() - 1]?.value}</Text>
                    <Text style={{ ...font(400, 14, colors.descriptionColor) }}>
                      {t('about_your_day.updated')} {latestMoodUpdate}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            </WalkThrough>
          </View>
        ) : (
          <View style={{ width: '48%' }}>
            <WalkThrough
              data={getDataForServices(currentStep)}>
              <View style={styles.moodButton}>
                <Text style={styles.buttonText}>{t('about_your_day.feeling_status')}</Text>

                <View style={{ flex: 1, justifyContent: 'space-between' }}>
                  <Text style={styles.sliderInfoText}>{t('about_your_day.update_feeling_status')}</Text>
                  <PrimaryButton
                    title="Actualizar"
                    buttonStyles={styles.connectButton}
                    onPress={() => navigate('MoodTracker')}
                  />
                </View>
              </View>
            </WalkThrough>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  aboutYourDayStyleBox: { flexDirection: 'row', gap: 10, alignItems: 'center', paddingTop: hp(10) },
  activityinStyle: {
    flex: 1,
    paddingTop: hp(10),
    alignItems: 'center',
    justifyContent: 'center',
  },
  aboutContainer: {
    marginHorizontal: 17,
    marginVertical: hp(36),
    gap: 15,
  },
  titleText: { ...font(600, 14, colors.primaryColor1) },
  mainContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  pedometerButton: {
    maxHeight: hp(150),
    padding: 8,
    gap: 8,
    borderRadius: 12,
    backgroundColor: colors.boxColor,
    overflow: 'hidden',
  },
  buttonText: { ...font(600, 16, colors.primaryColor1) },
  sliderContainer: { gap: 15, margin: hp(5) },
  sliderInfoContainer: { flexDirection: 'row', gap: 5, justifyContent: 'space-around' },
  sliderInfo: { flexDirection: 'row', gap: 5 },
  dot: {
    height: 10,
    width: 10,
    borderRadius: 50,
    marginTop: hp(5),
    backgroundColor: colors.mainColor,
  },
  sliderInfoText: { ...font(400, 12, colors.descriptionColor) },
  connectButton: { height: 35 },
  moodTrackerButton: {
    padding: 10,
    backgroundColor: colors.boxColor,
    borderRadius: 12,
    height: hp(150),
  },
  moodInfoContainer: { width: '60%' },
  moodTitle: { ...font(600, 20, colors.primaryColor1) },
  moodValue: { ...font(400, 14, colors.primaryColor1) },
  moodButton: {
    padding: 8,
    gap: 6,
    borderRadius: 12,
    backgroundColor: colors.boxColor,
    width: '100%',
    height: hp(150),
  },
  image: { height: hp(46), width: wp(63) },
  backgroundImage: {
    height: hp(130),
    width: wp(130),
    marginLeft: 50,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    overflow: 'hidden',
  },
});

export default AboutYourDay;
