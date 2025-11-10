import React from 'react';
import { StyleSheet, Text, FlatList, TouchableOpacity, Image, View } from 'react-native';
// Utils
import { colors, font, pixel } from '../utils';
import { ErrorItem } from '../../assets/image';

export default function HorizontalFlatlist({
  data,
  disabled,
  flatListContainer = {},
  containerStyle = {},
  valueTextStyle = {},
  numberOfLine = 3,
  boxStyle = {},
  imageStyle = {},
  onPress,
  idSelect = null,
}) {
  return (
    <View style={boxStyle}>
      <FlatList
        data={data}
        contentContainerStyle={[flatListContainer]}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        horizontal
        renderItem={({ item }) => {
          return (
            <TouchableOpacity
              disabled={disabled}
              style={[styles.container, containerStyle]}
              onPress={() => onPress(item)}
            >
              <Image
                source={
                  item?.url ? item.url : item?.data?.imageUrl ? item?.data?.imageUrl : ErrorItem
                }
                style={[
                  styles.image,
                  imageStyle,
                  // idSelect === item?.id && { borderWidth: 1, borderColor: colors.primaryColor1 },
                ]}
                resizeMode="cover"
              />
              <Text
                style={[
                  { ...font(600, 14, colors.descriptionColor) },
                  valueTextStyle,
                  idSelect === item?.id && { color: colors.primaryColor1 },
                ]}
                numberOfLines={numberOfLine}
              >
                {item?.name}
              </Text>
              <Text style={{ ...font(400, 14, colors.primaryColor1) }}>{item?.valueLabel}</Text>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 2,
    alignItems: 'center',
  },
  image: { height: pixel(55), width: pixel(55), borderRadius: pixel(50), overflow: 'hidden' },
});
