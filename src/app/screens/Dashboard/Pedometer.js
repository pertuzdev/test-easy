import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, SafeAreaView, View, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import WebView from 'react-native-webview';
import { ScrollView } from 'react-native-virtualized-view';
import {
  Star1,
  Star1InActive,
  Star2,
  Star2InActive,
  Star3,
  Star3InActive,
  Star4,
  Star4InActive,
} from '../../../assets/image';
import { colors, font, hp, pixel, wp } from '../../utils';
import { CommonHeader, HorizontalFlatlist, PedometerHistory } from '../../components';
import PedometerRangeSelector from '../../components/HomeComponent/PedometerRangeSelector';
import MedicalSpecialty from '../../model/MedicalSpecialty';
import { getStepsWeeks } from '../../services/ScreenAPI/AboutYourDayAPI';
import { useSelector } from 'react-redux';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';

export default function Pedometer() {
  const { healthData } = useSelector((store) => store.aboutYourDayReducer);
  const { token } = useSelector((store) => store.loginSignupReducer);
  const { t } = useTranslation();
  const [weekData, setWeekData] = useState([]);

  async function getWeekData() {
    try {
      const res = await getStepsWeeks({ token });
      setWeekData(res?.data);
    } catch (error) {
      firebase.crashlytics().log('getWeekData() error');
      firebase.crashlytics().recordError(error);
    }
  }

  useEffect(() => {
    getWeekData();
  }, []);

  const Data = [
    {
      id: 1,
      imageSource: healthData?.steps?.data?.value > 2500 ? Star1 : Star1InActive,
      value: '2,500',
      label: 'Pasos',
    },
    {
      id: 2,
      imageSource: healthData?.steps?.data?.value > 5000 ? Star2 : Star2InActive,
      value: '5,000',
      label: 'Pasos',
    },
    {
      id: 3,
      imageSource: healthData?.steps?.data?.value > 7500 ? Star3 : Star3InActive,
      value: '7,500',
      label: 'Pasos',
    },
    {
      id: 4,
      imageSource: healthData?.steps?.data?.value > 10000 ? Star4 : Star4InActive,
      value: '10,000',
      label: 'Pasos',
    },
  ];

  const Data_1 = Data.map(
    (item) => new MedicalSpecialty(item.id, item.value, item.imageSource, item, item.label)
  );

  const [selectedOption, setSelectedOption] = useState('Hoy');

  const handleOptionSelect = (key) => {
    setSelectedOption(key);
  };

  function SwitchTabs() {
    return (
      <View style={styles.tabStyle}>
        <TouchableOpacity
          style={[styles.box, selectedOption === 'Hoy' && styles.selectedRadioButton]}
          onPress={() => handleOptionSelect('Hoy')}
        >
          <View style={[styles.radioButton]}>
            <Text style={styles.radioButtonText}>Hoy</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.box, selectedOption === 'Esta semana' && styles.selectedRadioButton]}
          onPress={() => handleOptionSelect('Esta semana')}
        >
          <View style={[styles.radioButton]}>
            <Text style={styles.radioButtonText}>Esta semana</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.box, selectedOption === 'Este mes' && styles.selectedRadioButton]}
          onPress={() => handleOptionSelect('Este mes')}
        >
          <View style={[styles.radioButton]}>
            <Text style={styles.radioButtonText}>Este mes</Text>
          </View>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeAreaView}>
      <View style={styles.container}>
        <CommonHeader
          title={'Datos de salud'}
          showTitleDescription={selectedOption}
          centerBoxStyles={{ marginLeft: wp(-20) }}
        />
        <SwitchTabs />
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollViewContent, { flexGrow: 1 }]}
      >
        <View style={styles.main}>
          <Text style={styles.stepsText}>{t('pedometer.pedometer')}</Text>
          {selectedOption == 'Hoy' ? (
            <>
              <View style={{ alignItems: 'center' }}>
                <PedometerRangeSelector steps={parseFloat(healthData?.steps?.data?.value)} />
              </View>
            </>
          ) : (
            <PedometerHistory data={weekData} />
          )}

          <View style={styles.achievementStatus}>
            <Text style={styles.achievementText}>
              {t('pedometer.achievement')}
              {selectedOption.toLowerCase()}
            </Text>
            <HorizontalFlatlist
              data={Data_1}
              flatListContainer={styles.flatListContainer}
              disabled
            />

            <View style={styles.messageContainer}>
              <Text style={styles.messageText}>{t('pedometer.message')}</Text>
            </View>
          </View>

          <View style={styles.dividedContainer}>
            <Text style={styles.caloriesText}>{t('Calidad de sueño')}</Text>
          </View>
          <WebView
            source={{
              uri: 'https://portal.vivanta.io/graphs/sleep-by-week/7d43557f-9ac0-422e-a637-961e2cffbea8',
            }}
            style={{ height: 700 }}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeAreaView: { flex: 1, backgroundColor: colors.backgroundColor },
  container: {
    gap: 16,
    paddingVertical: hp(24),
    paddingTop: hp(40),
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    backgroundColor: colors.whiteColor,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 7,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4.65,
    elevation: 8,
    zIndex: 100,
  },
  tabStyle: {
    marginVertical: hp(15),
    flexDirection: 'row',
    justifyContent: 'center',
    gap: pixel(20),
  },
  selectedRadioButton: {
    backgroundColor: colors.mainColor,
    borderRadius: 10,
  },
  box: {
    flexDirection: 'row',
    borderWidth: 1,
    width: '25%',
    borderColor: colors.textInputColor,
    backgroundColor: colors.textInputColor,
    borderRadius: 10,
    justifyContent: 'space-between',
    padding: pixel(8),
  },
  radioButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
  },
  radioButtonText: {
    textAlign: 'center',
    color: colors.primaryColor1,
  },
  scrollView: { backgroundColor: colors.whiteColor },
  scrollViewContent: { flexGrow: 1 },
  main: {
    flex: 1,
    paddingBottom: 36,
    paddingHorizontal: 25,
    gap: hp(36),
    paddingTop: hp(20),
    backgroundColor: colors.backgroundColor,
  },
  stepsText: { ...font(600, 20, colors.primaryColor1) },
  dividedContainer: { flex: 1, width: '100%', gap: 10 },
  caloriesText: { ...font(600, 20, colors.primaryColor1) },
  caloriesInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  caloriesValueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  caloriesValue: { ...font(600, 14, colors.primaryColor1) },
  caloriesUnit: { ...font(400, 14, colors.primaryColor1) },
  caloriesTarget: { ...font(400, 12, colors.descriptionColor) },
  caloriesDescription: {
    ...font(400, 12, colors.descriptionColor),
    textAlign: 'center',
  },
  achievementStatus: { gap: 25 },
  achievementText: { ...font(600, 14, colors.primaryColor1) },
  flatListContainer: { width: '100%', justifyContent: 'space-between' },
  messageContainer: { alignItems: 'center', textAlign: 'center' },
  messageText: { ...font(400, 12, colors.descriptionColor), textAlign: 'center' },
});
