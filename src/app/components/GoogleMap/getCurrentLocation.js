import { Alert, Linking, PermissionsAndroid, Platform } from 'react-native';
import Geolocation from '@react-native-community/geolocation';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';
import { PERMISSIONS, request, RESULTS } from 'react-native-permissions';

async function requestPermission() {
  if (Platform.OS === 'ios') {
    const result = await request(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);
    if (result === RESULTS.GRANTED) {
      return 'granted';
    } else {
      return false;
    }
  } else {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED ? 'granted' : false;
    } catch (err) {
      firebase.crashlytics().log('requestPermission() failure');
      firebase.crashlytics().recordError(err);
      return false;
    }
  }
}

let pos;
async function getCurrentLocation(locationCallback, isSilent = false) {
  const hasLocationPermission = await requestPermission();
  if (hasLocationPermission === 'granted') {
    Geolocation.getCurrentPosition(
      (position) => {
        pos = position.coords;
        if (locationCallback) { locationCallback(pos); }
      },
      () => { },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
    );
  } else {
    if (!isSilent) {
      Alert.alert(
        'Permiso de ubicación',
        'Por favor, permita que la aplicación acceda a su ubicación actual',
        [
          {
            text: 'Ir a Configuración',
            onPress: async () => {
              if (Platform.OS === 'ios') {
                Linking.openURL('app-settings:');
              } else {
                await Linking.openSettings();
              }
            },
          },
        ]
      );
    }
  }
}

export { getCurrentLocation as default, pos };
