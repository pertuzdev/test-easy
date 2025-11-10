import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
// Utils
import { hp, pixel, font, colors } from '../utils';
// Components
import { CameraCircle, CustomCircleIcon } from './CommonUseIcon';
import { PencilEdit, PencilIcon } from '../../assets/icons';
import { RadioButton } from 'react-native-paper';

export default function AddressContainer({
  name,
  address,
  defaultAddress = false,
  onPressDelete,
  onEditPress,
  showDelete = false,
  showEdit = true,
  showDefaultIcon,
  containerStyles,
  onPress,
}) {
  return (
    <TouchableOpacity style={[styles.container, containerStyles]} onPress={onPress}>
      {showDefaultIcon ? (
        <RadioButton.Android
          status={defaultAddress ? 'checked' : 'unchecked'}
          color={colors.mainColor}
          onPress={onPress}
        />
      ) : null}
      <View style={{ width: '80%' }}>
        <Text style={{ ...font(600, 14, colors.primaryColor1) }}>{name}</Text>
        <Text
          numberOfLines={2}
          ellipsizeMode="tail"
          style={{ ...font(400, 14, colors.descriptionColor) }}
        >
          {address}
        </Text>
      </View>
      <View style={{ paddingVertical: hp(5), gap: 5 }}>
        {showEdit ? (
          <CameraCircle
            Icon={PencilIcon}
            height={18}
            width={18}
            onPress={onEditPress}
            containerStyle={{
              backgroundColor: colors.boxColor,
              padding: 10,
              height: 30,
              width: 30,
            }}
          />
        ) : null}

        {showDelete ? null : <View />}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: colors.mainColor,
    borderRadius: 12,
    marginBottom: hp(20),
    flexDirection: 'row',

    padding: 12,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  customStyles: {
    backgroundColor: colors.labColor,
    height: pixel(24),
    width: pixel(24),
  },
});
