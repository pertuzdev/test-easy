import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { hp, colors, font } from '../utils';

function Switch({
  label1,
  label2,
  value,
  sublabel1 = null,
  sublabel2 = null,
  subLebalStyle = {},
  doctorNotPresent = false,
  doctorOfferVirtual = true,
}) {
  const [selectedOption, setSelectedOption] = useState(1);
  const handleOptionSelect = (option, key) => {
    setSelectedOption(key);
    value?.(option);
  };
  return (
    <View style={styles.tabStyle}>
      <View style={styles.box}>
        <TouchableOpacity
          style={[
            styles.radioButton,
            selectedOption === 1 && styles.selectedRadioButton,
            !doctorOfferVirtual && selectedOption === 1 && styles.disabledPresent,
          ]}
          onPress={() => handleOptionSelect('1', 1)}
        >
          <Text style={[styles.radioButtonText, !doctorOfferVirtual && selectedOption === 1 && styles.disabledPresentText]}>{label1}</Text>
          {sublabel1 &&
            <Text
              style={[
                styles.radioButtonText,
                subLebalStyle,
                !doctorOfferVirtual && selectedOption === 1 && styles.disabledPresentSubText,
              ]}>
              {!doctorOfferVirtual ? 'N/A' : sublabel1}
            </Text>}
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.radioButton,
            selectedOption === 2 && styles.selectedRadioButton,
            doctorNotPresent && styles.disabledPresent,
          ]}
          onPress={() => handleOptionSelect('2', 2)}
        >
          <Text style={[styles.radioButtonText, doctorNotPresent && styles.disabledPresentText]}>
            {label2}
          </Text>
          {sublabel2 && (
            <Text
              style={[
                styles.radioButtonText,
                subLebalStyle,
                doctorNotPresent && styles.disabledPresentSubText,
              ]}
            >
              {doctorNotPresent ? 'N/A' : sublabel2}
            </Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  tabStyle: {
    width: '100%',
    marginBottom: 15,
  },
  titleBox: { ...font(400, 14, colors.descriptionColor), marginBottom: 4 },
  box: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: colors.textInputColor,
    backgroundColor: colors.textInputColor,
    minHeight: hp(44),
    borderRadius: 10,
    justifyContent: 'space-between',
    padding: 2,
  },
  radioButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    // padding: 10,
    borderRadius: 10,
    paddingVertical: 5,
  },
  radioButtonText: {
    textAlign: 'center',
    ...font(400, 16, colors.primaryColor1),
  },
  selectedRadioButton: {
    backgroundColor: colors.mainColor,
    borderRadius: 10,
    margin: 2,
  },
  disabledPresent: {
    backgroundColor: colors.descriptionColor,
  },
  disabledPresentText: {
    ...font(400, 16, colors.whiteColor),
  },
  disabledPresentSubText: {
    ...font(400, 18, colors.whiteColor),
  },
});
export default Switch;
