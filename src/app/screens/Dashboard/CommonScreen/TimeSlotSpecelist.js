import React, { useEffect, useRef, useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors, hp, pixel, wp, font } from '../../../utils';
import GenericIcon from '../../../components/vector_icon/GenericIcon';
import FormInput from '../../../components/input/FormInput';
import dayjs from 'dayjs';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import LoadingModal from '../../../components/Loders/LoadingModal';
import { useTranslation } from 'react-i18next';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';

dayjs.extend(localizedFormat);

function TimeSlotSpecelist({
  setShowDatePickerSingle,
  currentMonthValue,
  selectedDate,
  setSelectedDate,
  selectedTime,
  setSelectedTime,
  value,
  setValue,
  slotData = [],
}) {
  const scrollRef = useRef();
  const { t, i18n } = useTranslation();
  dayjs.locale(i18n.language);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [slots, setSlots] = useState([]);
  const currentMonth = dayjs(currentMonthValue, 'YYYY-MM-DD');
  const selectedMonth = dayjs(currentMonthValue).format('MM');
  const currentYear = currentMonth.format('YYYY');

  const currentDay =
    selectedMonth === dayjs().format('MM') ? dayjs().format('D') : currentMonth.format('D');

  const getDaysInMonthArray = (year, month) => {
    const daysInMonth = dayjs(`${year}-${month}`, 'YYYY-MM').daysInMonth();
    const daysArray_ = [];
    for (let day = parseInt(currentDay, 10); day <= daysInMonth; day++) {
      const date = dayjs(`${year}-${month}-${day}`, 'YYYY-MM-DD');
      daysArray_.push({
        date: date.format('D'),
        dayName: date.format('dd').substring(0, 1).toUpperCase(),
      });
    }
    return daysArray_;
  };
  const year = currentYear;
  const month = selectedMonth;

  const daysArray = getDaysInMonthArray(year, month);

  const handleLeftIconPress = () => {
    const newCurrentIndex = currentIndex - 4;
    if (newCurrentIndex >= 0) {
      setCurrentIndex(newCurrentIndex);
      scrollRef.current?.scrollToIndex({ index: newCurrentIndex, animated: true });
    }
  };

  const handleRightIconPress = () => {
    const newCurrentIndex = currentIndex + 4;
    if (newCurrentIndex < daysArray.length) {
      setCurrentIndex(newCurrentIndex);
      scrollRef.current?.scrollToIndex({ index: newCurrentIndex, animated: true });
    }
  };

  const handleDateSelect = (item) => {
    setSelectedTime();
    setSelectedDate(
      dayjs(`${item.date}/${selectedMonth}/${currentYear}`, 'DD/MM/YYYY').format('YYYY-MM-DD')
    );
  };

  const handleSlots = async () => {
    setLoading(true);
    try {
      if (slotData[selectedDate]) {
        let newSlots = slotData[selectedDate].map((item) => ({
          time: item,
        }));

        if (dayjs(selectedDate).isSame(dayjs(), 'day')) {
          const currentTime = dayjs().add(1, 'hour');
          newSlots = newSlots.filter(slot => dayjs(slot.time, 'hh:mm a').isAfter(currentTime));
        }

        setSlots(newSlots);
      } else {
        setSlots([]);
      }
    } catch (error) {
      firebase.crashlytics().log('TimeSlotSpecelist handleSlots error');
      firebase.crashlytics().recordError(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleSlots();
  }, [selectedDate]);

  useEffect(() => {
    setSelectedDate(currentMonthValue);
  }, [currentMonthValue]);

  return (
    <View style={styles.container}>
      <View style={styles.timeSlotInnerBox}>
        <View style={styles.dateBox}>
          <Text style={styles.dateTextStyle}>{dayjs(currentMonthValue).format('MMMM YYYY')}</Text>
          <TouchableOpacity
            style={styles.downArrowBoxStyle}
            onPress={() => setShowDatePickerSingle(true)}
          >
            <GenericIcon
              name={'chevron-down'}
              style={styles.downIconStyle}
              isMaterialCommunityIcons={true}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.secondBoxStyle}>
          <TouchableOpacity style={styles.leftIconBoxStyle} onPress={handleLeftIconPress}>
            <GenericIcon
              name={'chevron-left'}
              style={styles.leftRightIconStyle}
              isMaterialCommunityIcons={true}
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.rightIconBoxStyle} onPress={handleRightIconPress}>
            <GenericIcon
              name={'chevron-right'}
              style={styles.leftRightIconStyle}
              isMaterialCommunityIcons={true}
            />
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.contentContainer}>
        <FlatList
          horizontal
          ref={scrollRef}
          data={daysArray}
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.flatListContentContainer}
          renderItem={({ item }) => {
            const isItemSelected = item.date === dayjs(selectedDate, 'YYYY MM DD').format('D');

            return (
              <TouchableOpacity
                style={{
                  ...styles.dateItem,
                  backgroundColor: isItemSelected ? colors.primaryColor1 : colors.textInputColor,
                }}
                onPress={() => handleDateSelect(item)}
              >
                <Text
                  style={{
                    ...font(400, 14, isItemSelected ? colors.whiteColor : colors.descriptionColor),
                  }}
                >
                  {item?.dayName}
                </Text>
                <Text
                  style={{
                    ...font(400, 12, isItemSelected ? colors.whiteColor : colors.descriptionColor),
                  }}
                >
                  {item?.date}
                </Text>
              </TouchableOpacity>
            );
          }}
        />
        <Text style={styles.availableHoursText}>{t('time_slot.availableHours')}</Text>
        <View style={styles.timeSlotsContainer}>
          {Array.isArray(slots) && slots.length > 1 ? (
            slots.map((item, index) => (
              <TouchableOpacity
                style={[
                  styles.timeSlotItem,
                  selectedTime === item.time && { backgroundColor: colors.primaryColor1 },
                ]}
                key={index}
                onPress={() => {
                  setSelectedTime(item.time);
                }}
              >
                <Text
                  style={[
                    styles.timeSlotText,
                    selectedTime === item.time && { color: colors.whiteColor },
                  ]}
                >
                  {item.time}
                </Text>
              </TouchableOpacity>
            ))
          ) : (
            <Text
              style={{
                ...font(400, 14, colors.descriptionColor),
                textAlign: 'center',
                width: '100%',
              }}
            >
              No hay horario de cita disponible
            </Text>
          )}
        </View>
        <View style={styles.inputContainer}>
          <FormInput
            label={t('prescription.reason') + '*'}
            placeholder=""
            value={value}
            onChangeText={(message) => setValue(message)}
            minHeight={hp(120)}
            multiline={true}
            containerStyle={styles.boxContainer}
            color={colors.secondaryColor2}
          />
        </View>
      </View>
      <LoadingModal visible={loading} />
    </View>
  );
}

export default TimeSlotSpecelist;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  timeSlotInnerBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: wp(20),
    marginVertical: hp(20),
  },
  dateBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(10),
  },
  dateTextStyle: {
    ...font(600, 14, colors.descriptionColor),
  },
  downArrowBoxStyle: {
    height: pixel(25),
    width: pixel(25),
    borderRadius: pixel(25),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.textInputColor,
  },
  downIconStyle: {
    color: colors.primaryColor1,
    fontSize: pixel(20),
  },
  secondBoxStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(10),
  },
  leftIconBoxStyle: {
    height: pixel(35),
    width: pixel(35),
    borderRadius: pixel(35),
    backgroundColor: colors.textInputColor,
    justifyContent: 'center',
    alignItems: 'center',
  },
  leftRightIconStyle: {
    color: colors.primaryColor1,
    fontSize: pixel(30),
  },
  rightIconBoxStyle: {
    height: pixel(35),
    width: pixel(35),
    borderRadius: pixel(35),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.textInputColor,
  },
  contentContainer: {
    paddingLeft: wp(20),
    gap: hp(20),
  },
  flatListContentContainer: {
    gap: wp(15),
    paddingRight: wp(50),
  },
  dateItem: {
    gap: wp(10),
    borderRadius: wp(5),
    paddingHorizontal: wp(15),
    paddingVertical: hp(7),
    alignItems: 'center',
  },
  availableHoursText: {
    ...font(400, 14, colors.descriptionColor),
  },
  timeSlotsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: wp(10),

    alignItems: 'center',
    // width: "80%",
  },
  timeSlotItem: {
    paddingHorizontal: wp(8),
    paddingVertical: hp(7),
    backgroundColor: colors.textInputColor,
    borderRadius: wp(15),
    alignItems: 'center',
    justifyContent: 'center',
  },
  timeSlotText: {
    ...font(400, 13, colors.descriptionColor),
    width: wp(65),
    textAlign: 'center',
  },
  inputContainer: {
    marginBottom: hp(10),
    paddingRight: wp(20),
    width: '100%',
    justifyContent: 'center',
    marginTop: hp(20),
  },
  boxContainer: {
    marginBottom: hp(15),
  },
});
