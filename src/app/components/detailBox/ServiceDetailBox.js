import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native';
// Utils
import { colors, font, hp, pixel, wp } from '../../utils';
// Components
import { LikeUnlikeIcon } from '../CommonUseIcon';
// Assets
import { ErrorItem } from '../../../assets/image';

function ServiceDetailBox({ dataObject, onTap, liked, updateLike, onPress }) {
  return (
    <TouchableOpacity style={styles.boxContaner} onPress={onTap}>
      <Image
        source={dataObject?.imageSource ? {uri:dataObject.imageSource} : ErrorItem}
        style={styles.imageContainer}
      />
      <View style={styles.secondBoxStyle}>
        <View style={{ gap: 3 }}>
          <View style={styles.nameBoxContanerStyle}>
            <Text numberOfLines={1} ellipsizeMode="tail" style={styles.nameTextStyle}>
              {dataObject?.productName}
            </Text>
            <LikeUnlikeIcon
              containerStyle={styles.likeUnlikeContainer}
              iconSize={pixel(16)}
              onPress={onPress}
              liked={true}
              updateLike={updateLike}
              likeColor={colors.labColor}
            />
          </View>
          <View style={styles.descBoxStyle}>
            <Text style={{ ...font(400, 12, colors.descriptionColor) }}>
              {dataObject?.companyName}
            </Text>
          </View>
        </View>
        <View style={styles.ratingContainer}>
          <Text style={styles.costText}>C$ {dataObject?.price}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

export default ServiceDetailBox;
const styles = StyleSheet.create({
  likeUnlikeContainer: {
    height: pixel(28),
    width: pixel(28),
    backgroundColor: colors.textInputColor,
    alignItems: 'center',
    justifyContent: 'center',
  },

  boxContaner: {
    width: '100%',
    backgroundColor: colors.boxColor,
    alignItems: 'center',
    flexDirection: 'row',
    padding: 15,
    borderRadius: 10,
    gap: 10,
  },
  imageContainer: { height: hp(64), width: wp(64), backgroundColor: 'gray', borderRadius: 10 },

  secondBoxStyle: { flex: 1, backgroundColor: colors.boxColor, gap: 5 },
  nameBoxContanerStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 5,
  },
  nameTextStyle: {
    ...font(600, 14, colors.primaryColor1),
    width: '70%',
  },
  descBoxStyle: { flexDirection: 'row', justifyContent: 'space-between', gap: 5 },
  descTextStyle: { ...font(400, 12, colors.descriptionColor), width: '70%' },

  ratingContainer: { flexDirection: 'row', alignItems: 'center' },
  costText: { ...font(600, 20, colors.primaryColor1) },
});
