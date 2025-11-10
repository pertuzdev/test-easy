import React, { memo, useCallback, useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native';
import { colors, font, hp, pixel, wp } from '../../utils';
import StarRating from 'react-native-star-rating-widget';
import { Tag } from '../../../assets/icons';
import { ErrorItem } from '../../../assets/image';
import { LikeUnlikeIcon } from '../CommonUseIcon';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';

function DoctorDetailsBox({
  ratingValue = 1,
  dataObject,
  colorInclude = colors.categoryColor,
  colorIncludeText = colors.backgroundColor,
  amountFlag = false,
  showLike = false,
  onTap,
  liked,
  onlikePress,
}) {
  const { userData } = useSelector((store) => store.loginSignupReducer);
  const { t } = useTranslation();
  const [specelitesName, setSpecelitesName] = useState('');
  const [fees, setFees] = useState({
    easy_price: 0.0,
    regular_price: 0.0,
  });

  const resolveSpecialtiesAndFee = useCallback(() => {
    if (Array.isArray(dataObject?.specialties) && dataObject?.specialties.length > 0) {
      dataObject?.specialties.map((item) => {
        if (specelitesName.trim() != '') {
          setSpecelitesName(specelitesName + ', ' + item?.name);
        } else {
          setSpecelitesName(item?.name);
        }
      });
    }
    if (Array.isArray(dataObject?.fees) && dataObject?.fees.length > 0) {
      const validFee = dataObject.fees.find(item => item?.regular_price > 0);
      if (validFee) {
        setFees(validFee);
      }
    }
  }, []);

  useEffect(() => {
    resolveSpecialtiesAndFee();
  }, []);

  function AmountContainer({ amount }) {
    return (
      <View style={styles.amountContainerBox}>
        <Tag fill={colors.primaryColor1} />
        <Text style={styles.amountContainerText}>${amount}</Text>
      </View>
    );
  }
  function IncludeContainer() {
    return (
      <View style={[styles.includeContainerBox, { backgroundColor: colorInclude }]}>
        <Tag fill={colors.backgroundColor} />
        <Text style={[styles.includeContainerText, { ...font(600, 12, colorIncludeText) }]}>
          {t('include')}
        </Text>
      </View>
    );
  }
  return (
    <TouchableOpacity style={styles.boxContaner} onPress={onTap}>
      <Image
        source={dataObject?.avatar ? { uri: dataObject?.avatar } : ErrorItem}
        style={styles.imageContainer}
      />
      <View style={styles.secondBoxStyle}>
        <View style={{ gap: 3 }}>
          <View style={styles.nameBoxContanerStyle}>
            <Text numberOfLines={1} ellipsizeMode="tail" style={styles.nameTextStyle}>
              {dataObject?.full_name}
            </Text>

            {amountFlag ?
              <IncludeContainer /> :
              <AmountContainer amount={userData?.active_plan ? fees.easy_price : fees.regular_price} />}
          </View>
          <View style={styles.descBoxStyle}>
            <Text style={styles.descTextStyle} numberOfLines={1}>
              {specelitesName}
            </Text>
            {userData?.active_plan && (
              <Text style={styles.amountTextStyle}>${fees.regular_price}</Text>
            )}
          </View>
        </View>
        {dataObject?.avg_rating ? (
          <View style={styles.ratingContainer}>
            <StarRating
              rating={1}
              enableHalfStar={false}
              enableSwiping={false}
              maxStars={1}
              starSize={20}
              onChange={() => { }}
              style={{ marginHorizontal: -7 }}
            />
            <Text style={styles.ratingTextStyle}>{dataObject?.avg_rating}/5</Text>
          </View>
        ) : null}
      </View>
      {showLike ? (
        <View style={styles.ThirdBoxStyle}>
          <LikeUnlikeIcon
            containerStyle={styles.likeUnlikeContainer}
            iconSize={pixel(16)}
            liked={liked}
            onPress={onlikePress}
            likeColor={colors.labColor}
            disabled
          />
        </View>
      ) : null}
    </TouchableOpacity>
  );
}

export default memo(DoctorDetailsBox, (prevProps, nextProps) => {
  return prevProps.dataObject?.id === nextProps.dataObject?.id;
});

const styles = StyleSheet.create({
  amountContainerBox: {
    padding: 5,
    backgroundColor: colors.mainColor,
    borderRadius: 20,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 5,
  },
  amountContainerText: { ...font(600, 12, colors.primaryColor1), marginRight: -2 },
  includeContainerBox: {
    paddingVertical: 3,
    paddingHorizontal: 10,

    borderRadius: 20,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 5,
  },
  includeContainerText: { marginRight: -2 },
  boxContaner: {
    width: '100%',
    backgroundColor: colors.boxColor,
    alignItems: 'flex-start',
    flexDirection: 'row',
    padding: 15,
    borderRadius: 10,
    gap: 10,
  },
  imageContainer: { height: hp(64), width: wp(64), backgroundColor: 'gray', borderRadius: 10 },
  secondBoxStyle: { flex: 1, backgroundColor: colors.boxColor, gap: 5 },
  ThirdBoxStyle: {
    alignSelf: 'flex-start',

    textAlign: 'center',
  },
  nameBoxContanerStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 5,
  },
  nameTextStyle: {
    ...font(600, 14, colors.primaryColor1),
    width: '60%',
  },
  descBoxStyle: { flexDirection: 'row', justifyContent: 'space-between', gap: 5 },
  descTextStyle: { ...font(400, 12, colors.descriptionColor), width: '70%' },
  amountTextStyle: {
    ...font(400, 12, colors.descriptionColor),
    textDecorationLine: 'line-through',
  },
  ratingContainer: { flexDirection: 'row', alignItems: 'center' },
  ratingTextStyle: { ...font(400, 12, colors.descriptionColor), marginLeft: 10 },
  likeUnlikeContainer: {
    height: pixel(28),
    width: pixel(28),
    backgroundColor: colors.textInputColor,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
