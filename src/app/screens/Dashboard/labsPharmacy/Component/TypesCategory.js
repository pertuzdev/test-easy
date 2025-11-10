import React, { useEffect, useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors, hp, pixel, font, wp } from '../../../../utils';
import { useTranslation } from 'react-i18next';
import { Productos, Servicios } from '../../../../../assets/image';
import { getBannerApi } from '../../../../services/ScreenAPI/OrderAPI';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';

//clinicas id=7
//Pharmacy id=0
//Wellness idProduct=4,idService=5
//dentist id=3

function TypesCategory({ navigateObject, setTypeValue, typeValue, setData, setFirstLoading }) {
  const [bannerUrl, setBannerUrl] = useState(null);
  const { t } = useTranslation();

  async function getBannerDetails() {
    try {
      const response = await getBannerApi({ id: navigateObject?.type });

      setBannerUrl(response?.data);
    } catch (e) {
      firebase.crashlytics().log('getBannerDetails() failed');
      firebase.crashlytics().recordError(e);
    }
  }

  useEffect(() => {
    if (navigateObject?.type === 0 || navigateObject?.type === 6 || navigateObject?.type === 3) {
      getBannerDetails();
    }
  }, []);
  if (navigateObject?.type === 0 || navigateObject?.type === 6 || navigateObject?.type === 3) {
    return (
      <TouchableOpacity style={styles.center} onPress={async () => {}}>
        {bannerUrl?.url && <Image source={{ uri: bannerUrl?.url }} style={styles.banner} />}
      </TouchableOpacity>
    );
  } else if (navigateObject?.type === 4) {
    return (
      <View style={styles.containerObject}>
        <TouchableOpacity
          style={styles.innerBox}
          onPress={() => {
            if (typeValue !== 4) {
              setData([]);
              setFirstLoading(true);
              setTypeValue(4);
            }
          }}
        >
          <Image
            source={Productos}
            style={[styles.imageInnerBox, typeValue === 4 && styles.boderWidth]}
          />
          <Text
            style={[styles.textStyle, typeValue === 4 && { color: colors.primaryColor1 }]}
            numberOfLines={2}
          >
            {t('Wellness.productos')}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.innerBox}
          onPress={() => {
            if (typeValue !== 5) {
              setData([]);
              setFirstLoading(true);
              setTypeValue(5);
            }
          }}
        >
          <Image
            source={Servicios}
            style={[styles.imageInnerBox, typeValue === 5 && styles.boderWidth]}
          />
          <Text style={[styles.textStyle, typeValue === 5 && { color: colors.primaryColor1 }]}>
            {t('Wellness.servicios')}
          </Text>
        </TouchableOpacity>
      </View>
    );
  } else {
    return <></>;
  }
}

export default TypesCategory;

const styles = StyleSheet.create({
  imageInnerBox: {
    height: pixel(62),
    width: pixel(62),
    borderRadius: pixel(62),
  },
  innerBox: {
    gap: 10,
    alignItems: 'center',
    width: wp(65),
  },
  boderWidth: { borderWidth: 1.5, borderColor: colors.typeValue },
  textStyle: { ...font(600, 10, colors.descriptionColor), textAlign: 'center' },
  center: {
    alignItems: 'center',
  },
  banner: {
    height: hp(100),
    resizeMode: 'cover',
    width: '90%',
    marginVertical: 10,
    borderRadius: 10,
  },
  containerObject: {
    flexDirection: 'row',
    gap: 10,
    minHeight: hp(80),
    resizeMode: 'cover',
    width: '100%',
    marginLeft: 15,
    marginVertical: 10,
    marginTop: 20,
    backgroundColor: colors.whiteColor,
  },
});
