import { StyleSheet, Text, View, FlatList } from 'react-native';
import React, { useState } from 'react';
// Utils
import { colors, font } from '../../utils';
// Components
import CustomSlider from '../CustomSlider';
// i18n
import { useTranslation } from 'react-i18next';

export default function PedometerHistory({ data }) {
  const [selectedOption, setSelectedOption] = useState('1');
  const { t } = useTranslation();

  const handleOptionSelect = (key) => {
    setSelectedOption(key);
  };

  const Data_1 = [
    { key: 1, day: t('pedometer.monday'), value: data[0]?.value, sliderColor: '#F96E21' },
    { key: 2, day: t('pedometer.tuesday'), value: data[1]?.value, sliderColor: '#FFCA00' },
    { key: 3, day: t('pedometer.wednesday'), value: data[2]?.value, sliderColor: colors.mainColor },
    { key: 4, day: t('pedometer.thursday'), value: data[3]?.value, sliderColor: '#0080FF' },
    { key: 5, day: t('pedometer.friday'), value: data[4]?.value, sliderColor: '#F96E21' },
    { key: 6, day: t('pedometer.saturday'), value: data[5]?.value, sliderColor: '#0080FF' },
    { key: 7, day: t('pedometer.sunday'), value: data[6]?.value, sliderColor: '#F96E21' },
  ];

  return (
    <>
      <FlatList
        data={Data_1}
        renderItem={({ item }) => {
          return (
            <View style={styles.podometerBoxStyle}>
              <Text style={styles.textStylePod}>{item.day}</Text>
              <CustomSlider
                style={{ width: '70%' }}
                sliderSize={6}
                thumbSize={12}
                maximumValue={10000}
                minimumTintColor={item.sliderColor}
                maximumTrackTintColor="#000000"
                thumbTintColor={colors.descriptionColor}
                value={item.value}
              />
            </View>
          );
        }}
      />

      <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '100%' }}>
        <Text style={{ ...font(400, 14, colors.primaryColor1) }}>{t('pedometer.total_steps_this_week')} :</Text>
        <Text style={{ ...font(600, 14, colors.primaryColor1) }}>
          {Array.isArray(data) && data.length > 0 ? data[data.length - 1]['Pasos totales: '] : '00'}
        </Text>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  textStylePod: {
    ...font(400, 12, colors.descriptionColor),
    marginVertical: 5,
    lineHeight: 17,
  },
  podometerBoxStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: 17,
  },
});
