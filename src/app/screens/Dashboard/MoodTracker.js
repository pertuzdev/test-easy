import { StyleSheet, Text, Image, View, SafeAreaView, ActivityIndicator } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useIsFocused } from '@react-navigation/native';
// Utils
import { colors, font, hp, wp } from '../../utils';
// assets
import {
  Angry,
  AngryInActive,
  ConsultantPsychologist,
  ConsultasPsicologicas1,
  Happy,
  HappyInActive,
  Normal,
  NormalInActive,
  Sad,
  SadInActive,
  Stressed,
  StressedInActive,
} from '../../../assets/image';
// Components
import CommonHeader from './CommonHeader';
// components
import { EmptyList, HorizontalFlatlist, PrimaryButton } from '../../components';
import { CutstomLineChart } from '../../components/HomeComponent/Charts';
// api
import { GetWeeklyMood, UpdateMood, getTodayMood } from '../../services/ScreenAPI/MoodStatusAPI';
// redux
import { useDispatch, useSelector } from 'react-redux';
import MedicalSpecialty from '../../model/MedicalSpecialty';
import {
  setLatestMoodUpdate,
  setMoodDateData,
  setMoodValue,
  setMoodWeekData,
} from '../../redux/AboutYourDay/AboutYourDaySlice';
import LoadingPerticularPage from '../../components/Loders/LoadingPerticularPage';
import { setColor, setFullObject, setImageURl } from '../../redux/Dashboard/DashboardSlice';
import { navigate } from '../../navigation/RouterServices';
import { ScrollView } from 'react-native-gesture-handler';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';
import dayjs from 'dayjs';

export default function MoodTracker() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { isFocused } = useIsFocused();
  const { token, userData } = useSelector((store) => store.loginSignupReducer);
  const { moodValue, latestMoodUpdate } = useSelector((store) => store.aboutYourDayReducer);

  const [loading, setLoading] = useState(false);
  const [selectedOption, setSelectedOption] = useState('Hoy');
  const [moodData_, setMoodData_] = useState([]);
  const [moodDateData_, setMoodDateData_] = useState([]);

  const Data = [
    {
      id: 1,
      imageSource: moodValue == 5 ? Happy : HappyInActive,
      value: t('mood_tracker.happy'),
      moodkey: 5,
    },
    {
      id: 2,
      imageSource: moodValue == 4 ? Normal : NormalInActive,
      value: t('mood_tracker.normal'),
      moodkey: 4,
    },
    {
      id: 3,
      imageSource: moodValue == 3 ? Stressed : StressedInActive,
      value: t('mood_tracker.stress'),
      moodkey: 3,
    },
    {
      id: 4,
      imageSource: moodValue === 2 ? Sad : SadInActive,
      value: t('mood_tracker.sad'),
      moodkey: 2,
    },
    {
      id: 5,
      imageSource: moodValue === 1 ? Angry : AngryInActive,
      value: t('mood_tracker.Angry'),
      moodkey: 1,
    },
  ];
  const Data_1 = Data.map(
    (item) => new MedicalSpecialty(item.id, item.value, item.imageSource, item)
  );

  const handleOptionSelect = (key) => {
    setSelectedOption(key);
  };

  async function MoodUpdate(value) {
    setLoading(true);
    try {
      await UpdateMood({ moodStatus: value, token });
      await Promise.all(
        dispatch(setMoodValue(value)),
        dispatch(setLatestMoodUpdate(dayjs().format('DD/MM/YYYY')))
      );
      todayMood();
    } catch (error) {
      firebase.crashlytics().log('handleOptionSelect Update error');
      firebase.crashlytics().recordError(error);
    } finally {
      setLoading(false);
      GetMoodData();
    }
  }

  async function GetMoodData() {
    setLoading(true);
    try {
      const res = await GetWeeklyMood({ token });
      const arr = res.data.data;
      setMoodData_(arr.map((element) => element.value));
      setMoodDateData_(arr);
      dispatch(setMoodWeekData(arr.map((ele) => ele.value)));
      dispatch(setMoodDateData(arr));
    } catch (error) {
      firebase.crashlytics().log('Get mood data error');
      firebase.crashlytics().recordError(error);
    } finally {
      setLoading(false);
    }
  }

  async function todayMood() {
    setLoading(true);
    try {
      const res = await getTodayMood({ token });
      if (res?.data?.data) {
        await Promise.all(
          dispatch(setMoodValue(res?.data?.data?.value)),
          dispatch(
            setLatestMoodUpdate(dayjs(res?.data?.data?.created_at, 'DD/MM').format('DD/MM/YYYY'))
          )
        );
      }
    } catch (error) {
      firebase.crashlytics().log('todayMood() Get mood data error');
      firebase.crashlytics().recordError(error);
    } finally {
      setLoading(false);
    }
  }

  function onClickButton() {
    if (!userData?.active_plan) {
      navigate('Plans');
    } else {
      const item = {
        key: '2',
        text: t('dashboard.pshycologist_consultant'),
        imageSource: ConsultantPsychologist,
        screen: 'ConsultasMedicas1',
        screenName: 'ConsultasMedicas2',
        title: 'Consulta Psicológica',
        searchPlaceholders: 'Busca lo que necesitas…',
        titleColor: colors.backgroundColor,
        type: 'psychology',
      };
      const mapping = { color: colors.lavanda, imageUrl: ConsultasPsicologicas1 };
      const { color, imageUrl } = mapping;
      dispatch(setColor(color));
      dispatch(setImageURl(imageUrl));
      dispatch(setFullObject(item));
      navigate('ConsultasMedicas1', item);
    }
  }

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

  useEffect(() => {
    GetMoodData();
  }, [isFocused]);

  return (
    <SafeAreaView style={styles.container}>
      <CommonHeader
        title={t('mood_tracker.state')}
        label1={'Hoy'}
        label2={'Esta semana'}
        value={handleOptionSelect}
      />
      <ScrollView contentContainerStyle={styles.main} showsVerticalScrollIndicator={false}>
        {selectedOption === 'Hoy' ? (
          loading ? (
            <LoadingPerticularPage visible={loading} />
          ) : (
            <>
              <Text style={styles.headerText}>{t('mood_tracker.feel_today')}</Text>
              <View style={styles.todayContainer}>
                <View style={styles.flatlistContainer}>
                  <HorizontalFlatlist
                    disabled={moodValue ? true : false}
                    flatListContainer={{ width: '100%', justifyContent: 'space-between' }}
                    data={Data_1}
                    idSelect={showMoodValue(moodValue)}
                    onPress={(value) => {
                      MoodUpdate(value.data.moodkey);
                    }}
                  />
                </View>
                <View style={{ flexDirection: 'row', gap: 5 }}>
                  <Text style={styles.dateText}>{t('mood_tracker.last_scan')}</Text>
                  <Text style={styles.dateText}>
                    {loading ? (
                      <ActivityIndicator color={colors.primaryColor1} size={'small'} />
                    ) : (
                      latestMoodUpdate || t('mood_tracker.not_data')
                    )}
                  </Text>
                </View>
              </View>
            </>
          )
        ) : (
          <>
            <Text style={styles.headerText}>{t('mood_tracker.week_mood')}</Text>
            {Array.isArray(moodDateData_) && moodDateData_.length > 0 ? (
              <CutstomLineChart token={token} moodData={moodData_} moodWeekData={moodDateData_} />
            ) : (
              <EmptyList title={t('mood_tracker.no_data_exist')} />
            )}
          </>
        )}
        {moodValue ? (
          <View style={styles.messageContainer}>
            <View style={styles.messageContent}>
              {moodValue != 1 ? (
                <Text style={styles.helpText}>
                  {moodValue == 2 || moodValue == 3
                    ? t('mood_tracker.stress_and_sad_heading')
                    : moodValue == 4 || moodValue == 5
                    ? t('mood_tracker.happy_and_normal_heading')
                    : null}
                </Text>
              ) : null}

              <Text style={styles.descriptionText}>
                {moodValue == 2 || moodValue == 3
                  ? t('mood_tracker.stres_and_sad_message')
                  : moodValue == 4 || moodValue == 5
                  ? t('mood_tracker.happy_and_normal_message')
                  : t('mood_tracker.angry_message')}
              </Text>
            </View>
            <View style={styles.iconContainer}>
              <Image
                source={Data[showMoodValue() - 1]?.imageSource}
                style={styles.iconImage}
                resizeMode="contain"
              />
              <Text style={styles.stressedText}>{Data[showMoodValue() - 1]?.value}</Text>
            </View>
          </View>
        ) : null}
        <PrimaryButton
          title={t('primary_Button.start_your_phsyco_consultion')}
          buttonStyles={styles.buttonStyles}
          onPress={() => {
            onClickButton();
          }}
          textStyles={styles.buttonTextStyles}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.whiteColor,
    paddingBottom: hp(40),
  },
  main: {
    alignItems: 'center',
    paddingVertical: 36,
    paddingHorizontal: 25,
    gap: hp(36),
    paddingBottom: hp(40),
  },
  headerText: {
    ...font(600, 20, colors.primaryColor1),
  },
  todayContainer: {
    gap: 25,
  },
  flatlistContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dateText: {
    ...font(400, 14, colors.descriptionColor),

    alignItems: 'center',
    justifyContent: 'center',
    gap: wp(4),
  },
  messageContainer: {
    justifyContent: 'space-between',
    backgroundColor: colors.boxColor,
    padding: 12,
    borderRadius: 12,
    flexDirection: 'row',
    width: '100%',
  },
  messageContent: {
    width: '70%',
    gap: 10,
  },
  helpText: {
    ...font(600, 14, colors.primaryColor1),
  },
  descriptionText: {
    ...font(400, 12, colors.descriptionColor),
  },
  iconContainer: {
    alignItems: 'center',
  },
  iconImage: {
    height: hp(50),
    width: wp(50),
  },
  stressedText: {
    ...font(600, 14, colors.primaryColor1),
  },
  buttonStyles: {
    backgroundColor: colors.mainColor,
  },
  buttonTextStyles: {
    ...font(400, 16, colors.primaryColor1),
  },
});
