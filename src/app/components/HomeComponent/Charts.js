import { LineChart } from 'react-native-chart-kit';
import { colors, hp, pixel, wp } from '../../utils';
import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Angry, ErrorItem, Happy, Normal, Sad, Stressed } from '../../../assets/image';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';

function* yLabel() {
  yield* [' ', ' ', ' ', ' ', ' '];
}
export const CutstomLineChart = ({ token, moodData, moodWeekData }) => {
  const [moodWeekData1, setMoodWeekData1] = useState([]);
  const [last7Days, setLast7Days] = useState([]);
  const [loading, setLoading] = useState(false);
  const Data = [
    { id: 1, imageSource: Happy },
    {
      id: 2,
      imageSource: Normal,
    },
    {
      id: 3,
      imageSource: Stressed,
    },
    { id: 4, imageSource: Sad },
    { id: 5, imageSource: Angry },
  ];

  useEffect(() => {
    try {
      setLoading(true);
      const last7DaysValue = Array.from({ length: 7 }, (_, index) =>
        dayjs().subtract(index, 'day').format('DD/MM')
      ).reverse();
      setLast7Days(last7DaysValue);
      const newArray = last7DaysValue.map((day) => {
        const data = moodWeekData.find((item) => item.created_at === day);
        return data?.value || 0;
      });
      setMoodWeekData1(newArray);
      setLoading(false);
    } catch (e) {
      setLoading(false);
      firebase.crashlytics().log('Charts.js failure al useEffect');
      firebase.crashlytics().recordError(e);
    }
  }, []);

  const yLabelIterator = yLabel();
  const data = {
    labels: last7Days,
    datasets: [
      {
        data: [0], // min
        color: (opacity = 0) => 'rgba(255, 255, 255, 0)',
      },
      {
        data: [5], // min
        color: (opacity = 0) => 'rgba(255, 255, 255, 0)',
      },
      {
        data: moodWeekData1,
        color: (opacity = 1) => colors.descriptionColor, // optional
        strokeWidth: 1, // optional
      },
    ],
  };
  const chartConfig = {
    backgroundGradientFrom: colors.whiteColor,
    backgroundGradientTo: colors.whiteColor,
    color: (opacity = 1) => colors.primaryColor1,
    labelColor: (opacity = 1) => colors.descriptionColor,
    style: {
      borderRadius: 16,
    },
    propsForDots: {
      r: '6',
    },
  };
  return loading ? (
    <ActivityIndicator size={'small'} color={colors.primaryColor} />
  ) : (
    <View style={{ flexDirection: 'row' }}>
      <View style={styles.container}>
        {Data.map((item) => {
          return (
            <TouchableOpacity key={item?.id}>
              <Image
                source={item?.imageSource ? item?.imageSource : ErrorItem}
                style={styles.image}
                resizeMode="cover"
              />
            </TouchableOpacity>
          );
        })}
      </View>

      <LineChart
        data={data}
        width={wp(330)}
        height={hp(300)}
        chartConfig={chartConfig}
        yLabelsOffset={10}
        formatYLabel={() => yLabelIterator.next().value}
        withHorizontalLines={false}
        bezier
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    zIndex: 100,
    position: 'absolute',
    height: hp(215),
    width: wp(50),
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  image: {
    height: pixel(30),
    width: pixel(30),
    borderRadius: pixel(50),
    zIndex: 100,
  },
});
