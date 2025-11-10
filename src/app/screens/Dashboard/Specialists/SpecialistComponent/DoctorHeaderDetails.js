import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { colors, font, pixel } from '../../../../utils';
import { ErrorItem } from '../../../../../assets/image';
import { LikeUnlikeIcon } from '../../../../components/CommonUseIcon';
import StarRating from 'react-native-star-rating-widget';

function DoctorHeaderDetails({ doctor, onLikePress, loading = false }) {
  const array = doctor?.specialties;

  return (
    <View style={styles.containerBox}>
      <Image
        source={doctor?.avatar ? { uri: doctor?.avatar } : ErrorItem}
        style={styles.imageContainer}
      />
      <View style={styles.innerBox}>
        <View style={styles.nameBox}>
          <View style={{ gap: 3 }}>
            <Text style={{ ...font(600, 20, colors.primaryColor1) }}>{doctor?.full_name}</Text>
            <Text
              numberOfLines={2}
              ellipsizeMode="tail"
              style={{ ...font(600, 12, colors.descriptionColor) }}
            >
              {Array.isArray(array) && array.length > 0
                ? array?.map((item, index) => {
                    return item?.name + (index === array.length - 1 ? '' : ', ');
                  })
                : null}
            </Text>

            <StarRating
              rating={doctor?.avg_rating || 0}
              enableHalfStar={false}
              enableSwiping={false}
              maxStars={5}
              starSize={20}
              onChange={() => {}}
              style={{ marginHorizontal: -7 }}
            />
          </View>
        </View>

        <LikeUnlikeIcon
          containerStyle={{
            height: pixel(36),
            width: pixel(36),
            backgroundColor: colors.textInputColor,
            alignItems: 'center',
            justifyContent: 'center',
          }}
          loading={loading}
          iconSize={pixel(20)}
          liked={doctor?.is_favorite ? doctor?.is_favorite : false}
          onPress={onLikePress}
          likeColor={colors.labColor}
        />
      </View>
    </View>
  );
}

export default DoctorHeaderDetails;

const styles = StyleSheet.create({
  containerBox: {
    width: '100%',
    flexDirection: 'row',
    gap: 15,
    paddingVertical: 10,
  },
  innerBox: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'space-between',
  },
  nameBox: { gap: 10, width: '90%' },
  likeBox: {
    width: pixel(30),
    height: pixel(30),
    backgroundColor: colors.textInputColor,
    borderRadius: 30,
    marginTop: 3,
  },
  imageContainer: {
    width: pixel(83),
    height: pixel(83),
    borderRadius: 83,
    backgroundColor: 'gray',
    overflow: 'hidden',
  },
});
