import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors, font, pixel } from '../../utils';
import GenericIcon from '../vector_icon/GenericIcon';

function NotSelectedField({ title, onArrowPress }) {
  return (
    <View style={styles.container}>
      <View style={styles.detailsContainer}>
        <Text style={styles.titleText}>{title}</Text>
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

export default NotSelectedField;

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
