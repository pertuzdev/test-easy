import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors, font, pixel } from '../../utils';
import GenericIcon from '../vector_icon/GenericIcon';
import { useSelector } from 'react-redux';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import localeData from 'dayjs/plugin/localeData';
import { useTranslation } from 'react-i18next';

dayjs.extend(customParseFormat);
dayjs.extend(localizedFormat);
dayjs.extend(localeData);

function DateTimeDetails({ title = 'Fecha y hora', data = [], onArrowPress }) {
  const { appointmentTimeDetails } = useSelector((store) => store.userAppointmentReducer);
  const { i18n } = useTranslation();
  const getDate = dayjs(appointmentTimeDetails?.selectedDate, 'YYYY-MM-DD').format('DD');
  const getMonth = dayjs(appointmentTimeDetails?.selectedDate, 'YYYY-MM-DD').locale(i18n.language).format('MMMM');

  const defaultListData = [
    // To Do (Current no type is coming and figma is also showing any type)
    appointmentTimeDetails?.type?.trim() && { id: 0, name: appointmentTimeDetails.type },
    { id: 1, name: `${getDate} de ${getMonth}` },
    { id: 2, name: appointmentTimeDetails?.selectedTime },
  ];

  const listData = Array.isArray(data) && data.length > 0 ? data : defaultListData.filter(Boolean);

  return (
    <View style={styles.container}>
      <View style={styles.detailsContainer}>
        <Text style={styles.titleText}>{title}</Text>
        <View style={styles.dataContainer}>
          {listData.map((item) => (
            <View style={styles.itemContainer} key={item.id}>
              <Text style={styles.itemText} numberOfLines={2}>
                {item.name}
              </Text>
            </View>
          ))}
        </View>
      </View>
      <TouchableOpacity style={styles.arrowContainer} onPress={onArrowPress}>
        <GenericIcon
          name={'chevron-right'}
          style={styles.arrowIcon}
          isMaterialCommunityIcons={true}
        />
      </TouchableOpacity>
    </View>
  );
}

export default DateTimeDetails;
const styles = StyleSheet.create({
  container: {
    width: '100%',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.mainColor,
    padding: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  detailsContainer: {
    gap: 10,
    width: '90%',
  },
  titleText: {
    ...font(600, 14, colors.primaryColor1),
  },
  dataContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
  },
  itemContainer: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginRight: 15,
    marginBottom: 5,
    backgroundColor: colors.textInputColor,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemText: {
    ...font(400, 13, colors.descriptionColor),
  },
  arrowContainer: {
    height: pixel(38),
    width: pixel(38),
    borderRadius: pixel(38),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.mainColor,
  },
  arrowIcon: {
    color: colors.primaryColor1,
    fontSize: pixel(35),
  },
});
