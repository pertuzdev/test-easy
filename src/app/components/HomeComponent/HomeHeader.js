import React from 'react';
import PropTypes from 'prop-types';
import { ImageBackground, StyleSheet, TouchableOpacity, Text, View } from 'react-native';
// Assets
import { ArrowRight, DrawerIcon } from '../../../assets/icons';
import { HomeHeaderBackground } from '../../../assets/image';
// Utils
import { colors, hp, pixel, wp, font } from '../../utils';
// router
import { navigate } from '../../navigation/RouterServices';
import { useTranslation } from 'react-i18next';
import ProductSearch from '../../screens/Dashboard/CommonScreen/ProductSearch';
import CartIsEmptyOrNot from '../CartIsEmptyOrNot';
import { useSelector } from 'react-redux';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

function HomeHeader({
  navigation,
  onActiveAppoitmentPress,
  isPremium,
  username = 'user',
  activeAppointment = false,
  onSeePlansTap,
}) {
  const { t } = useTranslation();
  const { cartItems } = useSelector((store) => store.cartReducer);
  const emptyCart = Array.isArray(cartItems) && cartItems.length === 0;
  return (
    <>
      <ImageBackground source={HomeHeaderBackground} style={styles.contanerStyle}>
        <View styles={styles.InnerContanerStyle}>
          <View style={styles.headerRow}>
            <TouchableOpacity
              style={[styles.iconBox, { backgroundColor: colors.primaryColor1 }]}
              onPress={() => navigation.openDrawer()}
            >
              <DrawerIcon />
            </TouchableOpacity>
            <TouchableOpacity
              disabled={emptyCart}
              onPress={() => {
                navigate('Cart');
              }}
              style={{ opacity: emptyCart ? 0.5 : 1 }}
            >
              <CartIsEmptyOrNot
                iconBoxStyle={{
                  borderWidth: 1,
                  borderColor: colors.primaryColor,
                }}
              />
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.containerStyle}>
          <Text style={styles.textStyle}>{t('dashboard.hello') + `, ${username}!`}</Text>
          <ProductSearch placeholder={t('dashboard.need_today')} />
        </View>
      </ImageBackground>
      {activeAppointment ? (
        <TouchableOpacity style={styles.container} onPress={onActiveAppoitmentPress}>
          <Text style={styles.text}>{t('dashboard.active_appointment')}</Text>
          <View style={styles.arrorRightStyle}>
            <Text style={styles.text}>{t('dashboard.go_back')}</Text>
            <ArrowRight height={14} width={14} stroke={colors.primaryColor1} />
          </View>
        </TouchableOpacity>
      ) : !isPremium ? (
        <TouchableOpacity
          style={[
            styles.container, {
              backgroundColor: colors.wellnesColor,
            }]}
          onPress={() => onSeePlansTap()}>
          <Text style={[styles.text, { ...font(600, 14, colors.textInputColor) }]}>
            {t('dashboard.get_medical_plan')}
          </Text>
          <View style={styles.arrorRightStyle}>
            <Text style={[styles.text, { ...font(600, 14, colors.textInputColor) }]}>
              {t('dashboard.view_plans')}
            </Text>
            <FontAwesome name="chevron-right" size={14} color={colors.textInputColor} />
          </View>
        </TouchableOpacity>
      ) : null}
    </>
  );
}
HomeHeader.propTypes = {
  navigation: PropTypes.object.isRequired,
  onActiveAppoitmentPress: PropTypes.func,
  isPremium: PropTypes.bool,
  username: PropTypes.string,
  activeAppointment: PropTypes.bool,
  onSeePlansTap: PropTypes.func,
};

export default HomeHeader;

const styles = StyleSheet.create({
  arrorRightStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: wp(5),
  },
  contanerStyle: {
    width: '100%',
    height: hp(230),
    zIndex: 100,
  },
  InnerContanerStyle: {
    width: '100%',
    height: hp(80),
  },
  headerRow: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    paddingHorizontal: wp(15),
    marginTop: hp(43),
    marginBottom: hp(10),
  },
  iconBox: {
    height: pixel(40),
    width: pixel(40),
    borderRadius: pixel(40),
    backgroundColor: 'black',
    alignItems: 'center',
    justifyContent: 'center',
  },
  containerStyle: {
    flex: 1,
    width: '100%',
    height: hp(150),
    paddingHorizontal: 15,
    borderBottomRightRadius: 20,
    borderBottomLeftRadius: 20,
    paddingBottom: 15,
    flexDirection: 'column',
    justifyContent: 'flex-end',
  },
  searchBox: {
    height: 45,
    borderRadius: 20,
    backgroundColor: colors.backgroundColor,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  textStyle: {
    marginBottom: 15,
    ...font(600, 28, colors.primaryColor1),
  },
  searchTitle: {
    ...font(400, 18, colors.descriptionColor),
  },
  container: {
    backgroundColor: colors.clinicasMainColor,
    paddingHorizontal: wp(17),
    paddingVertical: 10,
    paddingTop: hp(35),
    marginTop: hp(-25),
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
  },
  text: {
    ...font(600, 14, colors.primaryColor1),
    marginTop: -2,
  },
});
