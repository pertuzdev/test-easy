import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
// Assets
import { ArrowLeft } from '../../../assets/icons';
// Utils
import { colors, font, hp } from '../../utils';
import { goBack } from '../../navigation/RouterServices';

export default function CommonHeader({ title, label1, label2, value }) {
  const [selectedOption, setSelectedOption] = useState(label1);
  const handleOptionSelect = (key) => {
    setSelectedOption(key);
    value?.(key);
  };
  return (
    <View style={styles.header}>
      <View style={styles.rowContainer}>
        <TouchableOpacity onPress={() => goBack()} style={styles.backStyle}>
          <ArrowLeft />
        </TouchableOpacity>

        <View
          style={{
            alignItems: 'center',
          }}
        >
          <Text style={{ ...font(600, 14, colors.primaryColor1) }}>{title}</Text>
          <Text style={{ ...font(400, 12, colors.primaryColor1) }}>{selectedOption}</Text>
        </View>
        <View />
      </View>

      <View style={styles.tabStyle}>
        <TouchableOpacity
          style={[styles.box, selectedOption === label1 && styles.selectedRadioButton]}
          onPress={() => handleOptionSelect(label1)}
        >
          <View style={[styles.radioButton]}>
            <Text style={styles.radioButtonText}>{label1}</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.box, selectedOption === label2 && styles.selectedRadioButton]}
          onPress={() => handleOptionSelect(label2)}
        >
          <View style={[styles.radioButton]}>
            <Text style={styles.radioButtonText}>{label2}</Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tabStyle: {
    marginBottom: 15,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 11,
  },
  titleBox: { ...font(400, 14, colors.descriptionColor), marginBottom: 4 },
  box: {
    flexDirection: 'row',
    borderWidth: 1,
    width: '35%',
    borderColor: colors.textInputColor,
    backgroundColor: colors.textInputColor,
    borderRadius: 10,
    justifyContent: 'space-between',
    padding: 8,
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
  selectedRadioButton: {
    backgroundColor: colors.mainColor,
    borderRadius: 10,
  },
  rowContainer: {
    flexDirection: 'row',
    paddingVertical: 17,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backStyle: {
    width: 30,
    height: 30,
    justifyContent: 'center',
  },
  header: {
    padding: 16,
    paddingTop: hp(40),
    borderBottomRightRadius: 10,
    borderBottomLeftRadius: 10,
    backgroundColor: colors.whiteColor,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 9,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4.65,
    elevation: 8,
    zIndex: 100,
  },
});
