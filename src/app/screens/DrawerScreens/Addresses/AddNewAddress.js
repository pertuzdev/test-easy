import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import React, { useEffect, createRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
// Utils
import { colors, hp, font, wp, pixel, getLatLngByCountry } from '../../../utils';
// components
import { CommonHeader, PrimaryButton } from '../../../components';
// route
import { navigate } from '../../../navigation/RouterServices';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';

import GenericIcon from '../../../components/vector_icon/GenericIcon';

import getCurrentLocation from '../../../components/GoogleMap/getCurrentLocation';
import MapView, { Marker } from 'react-native-maps';

import { create } from 'apisauce';
import getAddress from '../../../components/GoogleMap/getAddress';
import { REACT_APP_MAP_API_KEY } from '@env';
import Reactotron from 'reactotron-react-native';
import { useSelector } from 'react-redux';

export default function AddNewAddress() {
  const { t } = useTranslation();
  const [address, setAddress] = useState();

  const geocoderClient = create({
    baseURL: 'https://maps.googleapis.com/maps/api/geocode/',
  });
  const mapRef = createRef();
  const { userData } = useSelector((store) => store.loginSignupReducer);
  const [myMarker, setMyMarker] = useState(getLatLngByCountry(userData?.nationality));

  geocoderClient.addMonitor(Reactotron.apisauce);

  async function set() {
    if (address?.longitude !== myMarker?.longitude || address?.latitude !== myMarker?.latitude) {
      const res = await geocoderClient.get(
        `json?latlng=${myMarker.latitude},${myMarker.longitude}&key=${REACT_APP_MAP_API_KEY}`
      );
      const _address = getAddress(res.data.results[0]);
      setAddress(_address);
      setMyMarker({
        latitude: _address.latitude,
        longitude: _address.longitude,
      });
      navigate('NewAddressDetails', { fullAddress: _address });
    } else {
      navigate('NewAddressDetails', { fullAddress: address });
    }
  }

  function handleMarker(e) {
    const coords = e.nativeEvent.coordinate;
    setMyMarker(coords);
  }

  useEffect(() => {
    if (myMarker && mapRef?.current) {
      mapRef.current.animateToRegion(
        {
          ...myMarker,
          latitudeDelta: 0.002,
          longitudeDelta: 0.002,
        },
        2000
      );
    }
  }, [myMarker]);

  useEffect(() => {
    getCurrentLocation((pos) => {
      setMyMarker({
        latitude: pos?.latitude,
        longitude: pos?.longitude,
      });
    });
  }, []);

  const renderRightButton = () => (
    <View style={styles.searchIcon}>
      <GenericIcon
        name={'magnify'}
        style={styles.searchIconStyle}
        isMaterialCommunityIcons={true}
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <CommonHeader title={t('address.new_address')} />
      <View style={styles.searchContainer}>
        <GooglePlacesAutocomplete
          predefinedPlaces={[]}
          query={{
            key: REACT_APP_MAP_API_KEY,
            language: 'es',
          }}
          onPress={(data, details = null) => {
            const address = getAddress(details);
            if (!address) { return; }
            setAddress({
              ...address,
              address: data?.description.split(',')[0],
            });
            setMyMarker({
              latitude: address.latitude,
              longitude: address.longitude,
            });
          }}
          onFail={(error) => console.error(error)}
          placeholder={t('address.search_placeholder')}
          minLength={2}
          autoFocus={false}
          returnKeyType={'default'}
          fetchDetails={true}
          GooglePlacesDetailsQuery={{ fields: ['geometry', 'formatted_address'] }}
          renderRightButton={renderRightButton}
          textInputProps={{ placeholderTextColor: colors.descriptionColor }}
          styles={styles.inputStyles}
        />
      </View>
      <View style={styles.mainContainer}>
        <View style={styles.mapContainer}>
          <MapView
            ref={mapRef}
            initialRegion={{
              ...myMarker,
              latitudeDelta: 0.002,
              longitudeDelta: 0.002,
            }}
            style={{ flex: 1, width: '100%' }}
            onPress={handleMarker}
          >
            <Marker coordinate={myMarker} draggable onDragEnd={handleMarker} />
          </MapView>
        </View>
        <Text style={styles.descriptionText}>{t('address.pin_the_place')}</Text>
        <View style={styles.buttonContainer}>
          <PrimaryButton
            title={t('addresses.continue')}
            textStyles={styles.buttonTextStyle}
            onPress={set}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundColor,
    paddingTop: hp(40),
    position: 'relative',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.boxColor,
    zIndex: 9999,
    borderRadius: pixel(20),
    marginHorizontal: wp(16),
    marginVertical: hp(20),
  },
  inputStyles: {
    textInputContainer: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    textInput: {
      ...font(400, 14, colors.descriptionColor),
      backgroundColor: 'transparent',
      height: hp(35),
      borderRadius: 7,
      paddingLeft: wp(20),
      color: '#5d5d5d',
    },
    description: {
      ...font(400, 14, colors.textColor),
    },
  },
  searchIcon: {
    width: pixel(28),
    height: pixel(28),
    borderRadius: pixel(500),
    marginRight: 10,
    backgroundColor: colors.mainColor,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchIconStyle: {
    fontSize: pixel(20),
    color: colors.descriptionColor,
  },
  mainContainer: {
    paddingHorizontal: wp(16),
    gap: hp(30),
    flex: 1,
  },
  mapContainer: {
    height: hp(325),
    width: wp(342),
    alignSelf: 'center',
    borderRadius: pixel(12),
  },
  descriptionText: {
    ...font(400, 14, colors.descriptionColor),
    width: '80%',
    alignSelf: 'center',
    textAlign: 'center',
  },
  buttonContainer: {
    paddingVertical: hp(100),
    gap: hp(20),
  },
  buttonTextStyle: {
    ...font(400, 16),
  },
});
