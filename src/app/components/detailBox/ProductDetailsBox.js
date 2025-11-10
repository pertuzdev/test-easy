import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native';
import { colors, font, pixel } from '../../utils';
import { Tag } from '../../../assets/icons';
import { ErrorItem } from '../../../assets/image';
import getSymbolFromCurrency from 'currency-symbol-map';
import { useSelector } from 'react-redux';

function ProductDetailsBox({ dataObject, showLike = false, onTap, liked, updateLike }) {
  const { userData } = useSelector((store) => store.loginSignupReducer);
  const currency = getSymbolFromCurrency(dataObject?.currency);
  function AmountContainer({ amount }) {
    return (
      <View style={styles.amountContainerBox}>
        <Tag fill={colors.primaryColor1} />
        <Text style={styles.amountContainerText}>
          {currency}
          {amount}
        </Text>
      </View>
    );
  }
  return (
    <TouchableOpacity style={styles.boxContaner} onPress={onTap}>
      <Image
        source={
          Array.isArray(dataObject?.photo) && dataObject?.photo.length > 0
            ? { uri: dataObject?.photo[0]?.url }
            : ErrorItem
        }
        style={styles.imageContainer}
      />
      <View style={styles.secondBoxStyle}>
        <View style={{ gap: 3 }}>
          <View style={styles.nameBoxContanerStyle}>
            <Text numberOfLines={2} ellipsizeMode="tail" style={styles.nameTextStyle}>
              {dataObject?.name}
            </Text>
            <AmountContainer
              amount={userData?.active_plan ? dataObject.price : dataObject?.price_regular}
            />
          </View>
          <View style={styles.descBoxStyle}>
            <View style={{ width: '70%', flexDirection: 'row' }}>
              <Text style={styles.descTextStyle} numberOfLines={1}>
                {dataObject?.company?.type_label}
              </Text>
              <Text style={styles.descTextStyle2} numberOfLines={1}>
                : {dataObject?.company?.name}
              </Text>
            </View>
            {userData?.active_plan && (
              <Text style={styles.amountTextStyle}>${dataObject?.price_regular}</Text>
            )}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

export default ProductDetailsBox;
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
  imageContainer: {
    height: pixel(55),
    width: pixel(55),
    backgroundColor: 'gray',
    borderRadius: 10,
  },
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
    ...font(600, 12, colors.primaryColor1),
    width: '67%',
  },
  descBoxStyle: { flexDirection: 'row', justifyContent: 'space-between', gap: 5 },
  descTextStyle: { ...font(600, 11, colors.descriptionColor) },
  descTextStyle2: { ...font(400, 11, colors.descriptionColor) },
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
