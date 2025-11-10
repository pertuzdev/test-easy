import React from 'react';
import { Text, View, StyleSheet, Image } from 'react-native';
import { colors, font, hp, pixel, wp } from '../../utils';
import GenericIcon from '../vector_icon/GenericIcon';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { useSelector } from 'react-redux';
import NotSelectedField from './NotSelectedField';
import { Mastercard, Visa } from '../../../assets/image';
import { useTranslation } from 'react-i18next';

const AtmDetailsCard = ({
  showArrowIcon,
  showContainer = false,
  containerStyle,
  onArrowPress,
  customCardDetails = null,
}) => {
  const { defaultAtmCard } = useSelector((store) => store.loginSignupReducer);
  const { t } = useTranslation();

  const CardIconComponent = ({ style = {}, type }) => {
    var source = null;
    switch (type) {
      case 'visa':
        source = Visa;
        break;
      case 'mastercard':
        source = Mastercard;
        break;
      default:
        source = Mastercard;
        break;
    }
    if (source)
      {return (
        <Image
          resizeMode="contain"
          source={source}
          style={{ width: wp(40), height: hp(30), ...style }}
        />
      );}
    return <></>;
  };

  return customCardDetails || defaultAtmCard ? (
    <View style={[styles.container, containerStyle]}>
      <View style={styles.detailsContainer}>
        <Text style={styles.titleText}>{t('atmDetails.methodOfPayment')}</Text>
        <View style={styles.paymentMethodContainer}>
          <View style={styles.paymentMethodInnerContainer}>
            <CardIconComponent type={customCardDetails?.type || defaultAtmCard?.type} />
            <Text style={styles.paymentMethodText}>
              {customCardDetails?.card_number_mask || defaultAtmCard?.card_number_mask}
            </Text>
          </View>
        </View>
      </View>

      {showArrowIcon ? (
        <TouchableOpacity style={styles.arrowContainer} onPress={onArrowPress}>
          <GenericIcon
            name={'chevron-right'}
            style={styles.arrowIcon}
            isMaterialCommunityIcons={true}
          />
        </TouchableOpacity>
      ) : (
        <View />
      )}
    </View>
  ) : (
    <NotSelectedField title={t('atmDetails.addPaymentMethod')} onArrowPress={onArrowPress} />
  );
};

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
  paymentMethodContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
  },
  paymentMethodInnerContainer: {
    flexDirection: 'row',
    gap: 15,
    alignItems: 'center',
  },
  paymentMethodText: {
    ...font(400, 14, colors.descriptionColor),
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

export default AtmDetailsCard;
