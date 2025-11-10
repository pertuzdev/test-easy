import { StyleSheet, Text, View, Image } from 'react-native';
import React from 'react';
import { wp, font, colors, pixel } from '../../utils';
import { useTranslation } from 'react-i18next';
import { ErrorItem } from '../../../assets/image';
import { useSelector } from 'react-redux';

export default function ProfileHeader({ showEmail = false, showPhonNumber = false, imageStyle }) {
  const { t } = useTranslation();
  const { userData } = useSelector((store) => store.loginSignupReducer);

  return (
    <View style={styles.container}>
      <Image
        source={userData?.avatar ? { uri: userData?.avatar } : ErrorItem}
        style={[styles.image, imageStyle]}
      />
      <View style={{ gap: 2 }}>
        <Text style={{ ...font(600, 14, colors.primaryColor1) }}>
          {userData?.full_name ? userData?.full_name : t('app_name')}
        </Text>

        {showEmail ? (
          <Text style={{ ...font(400, 14, colors.descriptionColor) }}>{userData?.email}</Text>
        ) : (
          <Text
            ellipsizeMode="tail"
            style={{
              ...font(400, 14, colors.descriptionColor),
              width: wp(265),
            }}
            numberOfLines={2}
          >
            {userData?.active_plan ? `Plan ${userData?.active_plan?.name}` : null}
          </Text>
        )}

        {showPhonNumber ? (
          <Text style={{ ...font(400, 14, colors.descriptionColor) }}>
            {userData?.phone_number}
          </Text>
        ) : (
          <View />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  image: { width: pixel(75), height: pixel(75), borderRadius: wp(100) },
  container: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: wp(25),
  },
});
