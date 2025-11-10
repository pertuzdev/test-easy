import React from 'react';
import { Text, View, StyleSheet, TouchableOpacity, Image } from 'react-native';
// Utils
import { hp, wp, colors, pixel, font } from '../utils';
// Assets
import CartIcon from '../../assets/CartIcon.png';
// route
import { useNavigation } from '@react-navigation/native';
// components
import GenericIcon from './vector_icon/GenericIcon';

function MerchantHeader({ title, show = false, showBack = true, showTitle = true }) {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      {showBack ? (
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <GenericIcon
            name={'chevron-left'}
            style={{
              fontSize: pixel(35),
              color: colors.primaryColor1,
            }}
            isMaterialCommunityIcons={true}
          />
        </TouchableOpacity>
      ) : (
        <View />
      )}
      {showTitle ? (
        <View>
          <Text style={styles.headerTitle}>{title}</Text>
        </View>
      ) : (
        <View />
      )}

      {show ? (
        <TouchableOpacity onPress={() => navigation.navigate('Cart')}>
          <Image source={CartIcon} style={styles.image} />
        </TouchableOpacity>
      ) : (
        <View />
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
    flexDirection: 'row',
    paddingHorizontal: wp(20),
    width: '100%',
    marginTop: 40,
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.transparentColor,
  },
  image: {
    width: wp(34),
    height: hp(36),
  },
  headerTitle: {
    ...font(600, 17, colors.primaryColor1),
  },
});
export default MerchantHeader;
