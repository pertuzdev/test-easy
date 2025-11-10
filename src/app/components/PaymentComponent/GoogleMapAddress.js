import React from 'react';
import { Text, View, StyleSheet, TouchableOpacity } from 'react-native';
import { colors, font, pixel } from '../../utils';
import Map from '../GoogleMap/Map';
import { useSelector } from 'react-redux';
import NotSelectedField from './NotSelectedField';
import { navigate } from '../../navigation/RouterServices';
import { useTranslation } from 'react-i18next';
import GenericIcon from '../vector_icon/GenericIcon';

const GoogleMapAddres = (props) => {
  const { defaultAddress } = useSelector((store) => store.loginSignupReducer);

  const { t } = useTranslation();
  const fullAddress = `${defaultAddress?.house !== undefined ? defaultAddress?.house : ''}, ${
    defaultAddress?.city !== undefined ? defaultAddress?.city : ''
  }, ${defaultAddress?.state !== undefined ? defaultAddress?.state : ''}, ${
    defaultAddress?.country !== undefined ? defaultAddress?.country : ''
  }, ${defaultAddress?.zipCode !== undefined ? defaultAddress?.zipCode : ''}`;
  return defaultAddress ? (
    <View style={styles.container}>
      <View style={styles.mapContainer}>
        <Map
          propAdd={{
            latitude: defaultAddress?.latitude,
            longitude: defaultAddress?.longitude,
          }}
          isEditable={false}
        />
      </View>
      <View style={styles.addressInfoContainer}>
        <View style={styles.infoTextContainer}>
          <Text style={styles.titleText}>{t('address.shipping_address')}</Text>
          <View style={styles.addressDetailsContainer}>
            <View style={styles.addressInnerContainer}>
              <Text style={styles.addressText} numberOfLines={2}>
                {fullAddress}
              </Text>
            </View>
            <TouchableOpacity
              style={styles.arrowContainer}
              onPress={() => {
                navigate('Addresses');
              }}
            >
              <GenericIcon
                name={'chevron-right'}
                style={styles.arrowIcon}
                isMaterialCommunityIcons={true}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  ) : (
    <NotSelectedField
      title={'Añade tu dirección de envío'}
      onArrowPress={() => {
        navigate('Addresses');
      }}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.mainColor,
    padding: 10,
    marginBottom: 20,
  },
  mapContainer: {
    height: 100,
    backgroundColor: colors.backgroundColor,
    marginBottom: 20,
  },
  addressInfoContainer: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  infoTextContainer: {
    gap: 10,
    width: '100%',
  },
  titleText: {
    ...font(600, 14, colors.primaryColor1),
  },
  addressDetailsContainer: {
    flexDirection: 'row',
    // flexWrap: "wrap",
    justifyContent: 'space-between',
  },
  addressInnerContainer: {
    flexDirection: 'row',
    gap: 15,
    alignItems: 'center',
    width: '70%',
  },
  addressText: {
    ...font(400, 14, colors.descriptionColor),
  },
  arrowContainer: {
    height: pixel(38),
    width: pixel(38),
    borderRadius: pixel(38),
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 5,
    backgroundColor: colors.mainColor,
  },
  arrowIcon: {
    color: colors.primaryColor1,
    fontSize: pixel(35),
  },
});

export default GoogleMapAddres;
