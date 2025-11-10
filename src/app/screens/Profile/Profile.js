import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  Image,
  SafeAreaView,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { ScrollView } from 'react-native-virtualized-view';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';

// Assets
import {
  Account,
  Angry,
  AngryInActive,
  Credits,
  Directions,
  Especialist,
  Examine,
  HandClap,
  Happy,
  HappyInActive,
  MedicalData,
  Normal,
  NormalInActive,
  Payment,
  Sad,
  SadInActive,
  Star1,
  Stressed,
  StressedInActive,
} from '../../../assets/image';
// utils
import { colors, hp, font, wp, pixel } from '../../utils';
// Components
import { EmptyList, HorizontalFlatlist, PrimaryButton, ProfileHeader } from '../../components';
import { useTranslation } from 'react-i18next';
import CommonHeader from '../../components/CommonHeader';
import { CutstomLineChart } from '../../components/HomeComponent/Charts';
import PedometerRangeSelector from '../../components/HomeComponent/PedometerRangeSelector';
import { navigate } from '../../navigation/RouterServices';
import MedicalSpecialty from '../../model/MedicalSpecialty';
import { useSelector } from 'react-redux';
import { ArrowRight, Blood, HeartRate, Lungs, Oxygen, Stress } from '../../../assets/icons';
import Share from 'react-native-share';
import showAlert from '../../components/ErrorPages/CommingSoom';

export default function Profile() {
  // Localization
  const { t } = useTranslation();
  const { moodValue, moodDateData, latestMoodUpdate, moodWeekData, healthData, moodData } =
    useSelector((store) => store.aboutYourDayReducer);
  const { userCredit, userData } = useSelector((store) => store.loginSignupReducer);

  // Basic profile details
  const ProfileDataDetails = [
    { key: 1, imageSource: Account, value: t('profile.profile_data'), navigateTo: 'ProfileData' },
    {
      key: 2,
      imageSource: MedicalData,
      value: t('profile.medical_data'),
      navigateTo: 'MedicalData',
    },
    { key: 3, imageSource: Directions, value: t('profile.address'), navigateTo: 'Addresses' },
    {
      key: 4,
      imageSource: Payment,
      value: t('profile.payment_method'),
      navigateTo: 'PaymentMethod',
    },
  ];

  const PorfileDataDetails_1 = ProfileDataDetails.map(
    (item) => new MedicalSpecialty(item.key, item.value, item.imageSource, item)
  );

  // Mood status data
  const stateData = [
    { id: 1, imageSource: moodValue == 5 ? Happy : HappyInActive, value: t('mood_tracker.happy') },
    {
      id: 2,
      imageSource: moodValue == 4 ? Normal : NormalInActive,
      value: t('mood_tracker.normal'),
    },
    {
      id: 3,
      imageSource: moodValue == 3 ? Stressed : StressedInActive,
      value: t('mood_tracker.stress'),
    },
    { id: 4, imageSource: moodValue == 2 ? Sad : SadInActive, value: t('mood_tracker.sad') },
    { id: 5, imageSource: moodValue == 1 ? Angry : AngryInActive, value: t('mood_tracker.Angry') },
  ];
  const stateData_1 = stateData.map(
    (item) => new MedicalSpecialty(item.key, item.value, item.imageSource, item)
  );

  // Profile extras data
  const moreInfo = [
    {
      key: 2,
      imageSource: HandClap,
      label: 'Invita amigos y obtén descuentos',
      btnTitle: 'Invitar amigos',
      navigationTo: 'Invite',
    },
    {
      key: 3,
      imageSource: Examine,
      label: 'Tus exámenes',
      btnTitle: 'Ver',
      navigationTo: 'LabTest',
    },
    {
      key: 4,
      imageSource: Especialist,
      label: 'Tus especialistas',
      navigationTo: 'UserEspecialist',
      btnTitle: 'Ver',
    },
    {
      key: 4,
      imageSource: Especialist,
      label: 'Tus especialistas',
      navigationTo: 'UserEspecialist',
      btnTitle: 'Ver',
      hidden: true,
    },
  ];

  const shareOnWhatsApp = async () => {
    try {
      await Share.open({
        message:
          Platform.OS === 'android'
            ? 'https://play.google.com/store/apps/details?id=com.easymdv2.android'
            : 'https://apps.apple.com/in/app/easymd/id1579924481',
      });
    } catch (error) {
      firebase.crashlytics().log('Profile shareOnWhatsApp() error');
      firebase.crashlytics().recordError(error);
    }
  };
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.whiteColor, paddingTop: hp(40) }}>
      <CommonHeader title={t('profile.easyMd_profile')} />
      <View style={{ paddingHorizontal: wp(24), paddingBottom: hp(20) }}>
        <ProfileHeader />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
        <HorizontalFlatlist
          data={PorfileDataDetails_1}
          flatListContainer={styles.profileHRlist}
          valueTextStyle={{ ...font(600, 10, colors.descriptionColor) }}
          onPress={(values) => {
            navigate(values?.data?.navigateTo);
          }}
        />

        {/* Profile extras */}
        <FlatList
          data={moreInfo}
          numColumns={2}
          columnWrapperStyle={{ justifyContent: 'space-around', marginVertical: hp(12) }}
          renderItem={({ item }) => {
            return (
              <View style={[styles.itemContainer, item?.hidden ? { backgroundColor: 'transparent' } : {}]}>
                {!item?.hidden && (
                  <>
                    <Image
                      source={item.imageSource}
                      style={{ height: hp(60), width: wp(70) }}
                      resizeMode="contain"
                    />
                    <View style={{ minHeight: 40, alignItems: 'center', justifyContent: 'center' }}>
                      <Text
                        numberOfLines={3}
                        style={{ ...font(400, 14, colors.primaryColor1), textAlign: 'center' }}
                      >
                        {item.label}
                      </Text>
                      {item?.extra && (
                        <Text
                          numberOfLines={3}
                          style={{ ...font(600, 16, colors.primaryColor1), textAlign: 'center' }}
                        >
                          {item.extra}
                        </Text>
                      )}
                    </View>

                    <PrimaryButton
                      title={item.btnTitle}
                      textStyles={{
                        color: colors.primaryColor1,
                      }}
                      onPress={() => {
                        if (item.navigationTo === 'Invite') {
                          shareOnWhatsApp();
                        } else if (item.navigationTo === 'FAQ') {
                          showAlert('Muy pronto...', '');
                        } else {
                          navigate(item.navigationTo);
                        }
                      }}
                      buttonStyles={{ backgroundColor: colors.mainColor }}
                    />
                  </>
                )}
              </View>
            );
          }}
        />

        {/* Mood status */}
        <View style={styles.box}>
          <View>
            <Text style={{ ...font(600, 14, colors.primaryColor1) }}>{t('your_state')}</Text>
            <Text style={{ ...font(600, 14, colors.primaryColor1) }}>
              {t('mood_tracker.feel_today')}
            </Text>
          </View>
          <View style={styles.moodStatusContainer}>
            <HorizontalFlatlist
              data={stateData_1}
              flatListContainer={styles.profileHRlist}
              disabled
            />
            <Text style={{ ...font(400, 14, colors.descriptionColor) }}>
              {t('profile.last_lecture')}{' '}
              {latestMoodUpdate === null ? t('mood_tracker.no_data_exist') : latestMoodUpdate}
            </Text>
          </View>
          <Text style={{ ...font(600, 14, colors.primaryColor1) }}>
            {t('mood_tracker.status_history')}
          </Text>
          {Array.isArray(moodDateData) && moodDateData.length < 1 ? (
            <EmptyList title={t('mood_tracker.no_data_exist')} />
          ) : (
            <View
              style={{
                alignItems: 'center',
                backgroundColor: colors.whiteColor,
                paddingTop: hp(10),
              }}
            >
              <CutstomLineChart moodData={moodWeekData} moodWeekData={moodDateData} />
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: wp(20) },
  profileHRlist: {
    width: '100%',
    justifyContent: 'space-between',
  },
  itemContainer: {
    width: wp(155),
    backgroundColor: colors.boxColor,
    marginHorizontal: 6,
    alignItems: 'center',
    borderRadius: 12,
    gap: 10,
    padding: 12,
    borderColor: colors.descriptionColor,
  },
  messageContainer: {
    justifyContent: 'space-between',
    backgroundColor: colors.whiteColor,
    padding: 12,
    borderRadius: 12,
    flexDirection: 'row',
    width: '100%',
  },
  messageContainer2: {
    justifyContent: 'space-between',
    backgroundColor: colors.whiteColor,
    padding: 12,
    borderRadius: 12,
    gap: 10,
    width: '100%',
  },
  box: {
    backgroundColor: colors.lavanda,
    borderRadius: 12,
    padding: 12,
    gap: 16,
    marginVertical: hp(20),
  },
  moodStatusContainer: {
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 8,
    backgroundColor: colors.whiteColor,
  },
  flatListContainer: {
    alignItems: 'center',
    gap: 8,
  },
  resultItem: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
    backgroundColor: colors.whiteColor,
    padding: 9,
    borderWidth: 1,
    borderColor: colors.descriptionColor,
    borderRadius: 8,

    marginHorizontal: 2,
  },
  resultHeading: {
    ...font(400, 12, colors.descriptionColor),
  },
  resultReading: {
    ...font(400, 12, colors.descriptionColor),
  },
});
