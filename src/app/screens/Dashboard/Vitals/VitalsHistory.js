import { StyleSheet, Text, View, SafeAreaView, TouchableOpacity, FlatList } from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { colors, hp, font, wp } from '../../../utils';
import { CommonHeader, PrimaryButton } from '../../../components';
import { useSelector } from 'react-redux';
import { getVitelsRecord } from '../../../services/ScreenAPI/VitalsRecordApi';
import LoadingModal from '../../../components/Loders/LoadingModal';
import dayjs from 'dayjs';
import HistoryChart from './HistoryChart';
import ViewShot from 'react-native-view-shot';
import { ScrollView } from 'react-native-virtualized-view';
import { navigate, pop } from '../../../navigation/RouterServices';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';

function* yLabelStress() {
  yield* ['Ninguno', 'Bajo', 'Normal', 'Elevado', 'Muy alto'];
}

function labelStressIndexValue(index) {
  const labels = {
    0: 'Ninguno',
    1: 'Ninguno',
    2: 'Bajo',
    3: 'Normal',
    4: 'Elevado',
    5: 'Muy alto',
  };

  if (index >= 0 && index <= 5) {
    return labels[index];
  } else {
    return 'Invalid';
  }
}

async function parseData(vitalsHistory, interval, fromStamp, toStamp, keys) {
  const datasets = {};

  //Generate the timstamp buckets
  var numBuckets = Math.floor((toStamp - fromStamp) / interval);
  var buckets = {};
  var temp = numBuckets;
  while (temp--) {
    buckets[fromStamp + temp * interval] = [];
  }

  //Fill the timestamp buckets
  vitalsHistory.forEach((e) => {
    let idx = fromStamp + Math.floor((new Date(e.created_at) - fromStamp) / interval) * interval;
    if (idx in buckets) {
      buckets[idx].push(e);
    }
  });

  //Sort the buckets into the database
  keys.forEach((e) => {
    datasets[e] = [];
  });
  datasets.x_label = [];

  Object.keys(buckets)
    .sort()
    .forEach((stamp) => {
      datasets.x_label.push(stamp);
      keys.forEach((x) => {
        var sum = 0;
        buckets[stamp].forEach((item) => {
          sum += item[x];
        });
        if (sum == 0) {
          datasets[x].push(null);
        } else {
          datasets[x].push(Math.floor(sum / buckets[stamp].length));
        }
      });
    });
  return datasets;
}

export default function VitalsHistory(props) {
  const { t } = useTranslation();
  const { title, type, ext } = props?.route?.params?.objectVitals;
  const [selectedOption, setSelectedOption] = useState('day');
  const [days, setDays] = useState(1);
  const [average, setAverage] = useState('N/A');
  const [maxValue, setMaxValue] = useState('N/A');
  const [minValue, setMinValue] = useState('N/A');
  const [lastUpdateDate, setLastUpdateDate] = useState('N/A');
  const [loading, setLoading] = useState(false);
  const [vitalData, setVitalsData] = useState([]);
  const [dataset, setDataSet] = useState({});
  const [legendsValue, setLegendsValue] = useState(null);
  const [extention, setExtention] = useState({
    extention1: ext,
    extention2: ext,
    extention3: ext,
  });
  const { token } = useSelector((store) => store.loginSignupReducer);

  const calculateStats = async (dataVal) => {
    if (dataVal.length === 0) {
      setAverage('N/A');
      setMaxValue('N/A');
      setMinValue('N/A');
      return;
    }
    const values = dataVal.map((item) => item[type]);
    const max = Math.max(...values).toFixed(1);
    const min = Math.min(...values).toFixed(1);
    const avg = (values.reduce((sum, value) => sum + value, 0) / values.length).toFixed(1);
    setAverage(avg);
    setMaxValue(max);
    setMinValue(min);

    if (type === 'stress') {
      setExtention({
        extention1: labelStressIndexValue(parseInt(parseFloat(avg).toString())),
        extention2: labelStressIndexValue(parseInt(parseFloat(max).toString())),
        extention3: labelStressIndexValue(parseInt(parseFloat(min).toString())),
      });
    }
  };
  const getLastUpdatedDate = async (dataVal) => {
    if (dataVal?.length === 0) {
      return 'N/A';
    }
    const lastUpdatedDate = dayjs.max(dataVal.map((item) => dayjs(item.updated_at)));
    setLastUpdateDate(lastUpdatedDate.format('DD/MM/YYYY'));
  };

  async function getVitalsRecoredData(daysVal) {
    setLoading(true);
    try {
      const response = await getVitelsRecord({ token, filter: selectedOption });
      setVitalsData(response?.data?.data);
      const toDate = new Date();
      const fromDate = toDate - 86400 * 1000 * daysVal;
      const dataV = await parseData(response?.data?.data, 24 * 3600 * 1000, fromDate, toDate, [
        'rr',
        'bpm',
        'oxygen',
        'stress',
        'systolic',
        'diastolic',
      ]);
      setDataSet(dataV);

      await calculateStats(response?.data?.data);
      await getLastUpdatedDate(response?.data?.data);
    } catch (e) {
      firebase.crashlytics().log('getVitalsRecoredData() error');
      firebase.crashlytics().recordError(e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (type === 'diastolic') {
      setExtention({
        extention1: '/ 70',
        extention2: '/ 82',
        extention3: '/ 60',
      });
    } else {
      setExtention({
        extention1: ext,
        extention2: ext,
        extention3: ext,
      });
    }
  }, []);

  useEffect(() => {
    if (selectedOption === 'day') {
      setDays(1);
      getVitalsRecoredData(1);
    } else if (selectedOption === 'week') {
      setDays(7);
      getVitalsRecoredData(7);
    } else if (selectedOption === 'month') {
      setDays(24);
      getVitalsRecoredData(24);
    } else {
      getVitalsRecoredData(1);
    }
  }, [selectedOption]);

  const handleOptionSelect = (key) => {
    setSelectedOption(key);
  };

  const data = [
    { id: 1, heading: t('vitals.average'), reading: `${average} ${extention?.extention1}` },
    { id: 2, heading: t('vitals.max'), reading: `${maxValue} ${extention?.extention2}` },
    { id: 3, heading: t('vitals.min'), reading: `${minValue} ${extention?.extention3}` },
  ];

  const legends = [
    {
      typeVal: 'bpm',
      legend: t('vitals.heart_rate'),
      labels: dataset.x_label,
      data: dataset.bpm,
      captureRef: useRef(null),
    },
    {
      typeVal: 'rr',
      legend: t('vitals.respiratory_rate'),
      labels: dataset.x_label,
      data: dataset.rr,
      captureRef: useRef(null),
    },
    {
      typeVal: 'stress',
      legend: t('vitals.stress'),
      labels: dataset.x_label,
      data: dataset.stress,
      captureRef: useRef(null),
    },
    {
      typeVal: 'oxygen',
      legend: t('vitals.oxygen'),
      labels: dataset.x_label,
      data: dataset.oxygen,
      captureRef: useRef(null),
    },
    {
      typeVal: 'diastolic',
      legend: t('vitals.blood_pressure'),
      labels: dataset.x_label,
      data: dataset.systolic,
      captureRef: useRef(null),
      data2: dataset.diastolic,
    },
  ];

  useEffect(() => {
    setLegendsValue(legends);
  }, [dataset]);

  function SwitchTabs() {
    return (
      <View style={styles.tabStyle}>
        <TouchableOpacity
          style={[styles.box, selectedOption === 'day' && styles.selectedRadioButton]}
          onPress={() => handleOptionSelect('day')}
        >
          <View style={[styles.radioButton]}>
            <Text style={styles.radioButtonText}>{t('vitals.today')}</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.box, selectedOption === 'week' && styles.selectedRadioButton]}
          onPress={() => handleOptionSelect('week')}
        >
          <View style={[styles.radioButton]}>
            <Text style={styles.radioButtonText}>{t('vitals.this_week')}</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.box, selectedOption === 'month' && styles.selectedRadioButton]}
          onPress={() => handleOptionSelect('month')}
        >
          <View style={[styles.radioButton]}>
            <Text style={styles.radioButtonText}>{t('vitals.this_month')}</Text>
          </View>
        </TouchableOpacity>
      </View>
    );
  }
  return (
    <SafeAreaView style={{ flex: 1, paddingTop: hp(40), backgroundColor: colors.whiteColor }}>
      <View style={styles.container}>
        <CommonHeader title={title} showTitleDescription={t('vitals.history')} />
        <SwitchTabs />
      </View>
      <ScrollView>
        <View style={styles.mainContainer}>
          <Text style={{ ...font(600, 16, colors.primaryColor1) }}>{t('vitals.title_current')}</Text>
          <FlatList
            data={data}
            numColumns={3}
            contentContainerStyle={{}}
            style={{ paddingRight: 10 }}
            renderItem={({ item }) => (
              <View style={styles.resultItem}>
                <View>{item.icon}</View>
                <Text style={styles.resultHeading}>{item.heading}</Text>
                <Text style={styles.resultReading}>{item.reading}</Text>
              </View>
            )}
          />
          {legendsValue !== null &&
            legendsValue.map(({ legend, labels, data, data2, captureRef, typeVal }, index) =>
              typeVal === type ? (
                <ViewShot key={index} ref={captureRef}>
                  <HistoryChart
                    labels={labels}
                    data={data}
                    data2={data2}
                    days={days}
                    range={false}
                    legend={legend}
                    yLabel={type === 'stress' ? yLabelStress : null}
                  />
                </ViewShot>
              ) : null
            )}
        </View>
        <View style={{ paddingHorizontal: wp(20) }}>
          <Text
            style={{
              ...font(400, 12, colors.descriptionColor),
              textAlign: 'center',
              paddingHorizontal: 10,
              lineHeight: 15,
              paddingBottom: 20,
            }}
          >
            {t('vitals.last_update', { date: lastUpdateDate })}
          </Text>
          <PrimaryButton
            title={t('vitals.read_vitals')}
            textStyles={{ ...font(400, 16) }}
            onPress={() => {
              pop(3), navigate('Vastmindz');
            }}
          />
        </View>
      </ScrollView>
      <LoadingModal visible={loading} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flatListContainer: {},
  container: {
    gap: 16,
    backgroundColor: colors.backgroundColor,
    paddingBottom: hp(10),
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    shadowColor: 'rgba(132, 137, 140, 0.9)',
    shadowOffset: { width: 1, height: 1 },
    shadowOpacity: 0.4,
    shadowRadius: 3,
    elevation: 5,
  },
  box: {
    flexDirection: 'row',
    borderWidth: 1,
    width: '30%',
    borderColor: colors.textInputColor,
    backgroundColor: colors.textInputColor,
    borderRadius: 10,
    justifyContent: 'space-between',
    padding: 8,
  },
  tabStyle: {
    marginBottom: 15,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 11,
  },
  selectedRadioButton: {
    backgroundColor: colors.mainColor,
    borderRadius: 10,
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
  resultItem: {
    alignItems: 'center',
    backgroundColor: colors.whiteColor,
    padding: 6,
    borderWidth: 1,
    borderColor: 'rgba(130, 150, 156, 0.30)',
    borderRadius: 8,
    marginRight: 5,
    width: wp(110),
  },
  resultHeading: {
    ...font(400, 12, colors.primaryColor1),
  },
  resultReading: {
    ...font(600, 20, colors.blueColor),
  },
  mainContainer: {
    paddingTop: hp(24),
    marginLeft: 20,
    marginRight: 10,
    gap: hp(20),
  },
  graphContainer: {
    height: hp(270),
  },
});
