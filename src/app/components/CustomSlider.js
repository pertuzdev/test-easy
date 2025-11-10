import React from 'react';
import { StyleSheet, View } from 'react-native';
import { colors, pixel } from '../utils';

export default function CustomSlider({
  minimumTintColor = colors.mainColor,
  sliderSize = 8,
  thumbSize = 14,
  value = 0,
  maximumValue = 100,
  style,
}) {
  const sliderValue = (value / maximumValue) * 100;
  const rightPercentage = 100 - sliderValue;

  return (
    <View
      style={[
        {
          width: '100%',
          borderWidth: 0.1,
          height: sliderSize,
          borderTopLeftRadius: 12,
          borderBottomLeftRadius: 12,
          flexDirection: 'row',
        },
        style,
      ]}
    >
      <View
        style={{
          width: `${sliderValue}%`,
          height: sliderSize,
          borderRadius: 12,
          backgroundColor: minimumTintColor,
        }}
      />
      <View
        style={{
          borderWidth: 2,
          borderRadius: 500,
          height: pixel(thumbSize),
          width: pixel(thumbSize),
          position: 'absolute',
          left: `${sliderValue - 3}%`,
          zIndex: 200,
          marginTop: -2,
          borderColor: minimumTintColor,
          backgroundColor: colors.whiteColor,
        }}
      />
      <View
        style={{
          width: `${rightPercentage}%`,
          height: sliderSize,
          borderTopRightRadius: 12,
          borderBottomRightRadius: 12,
          backgroundColor: colors.descriptionColor,
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({});
