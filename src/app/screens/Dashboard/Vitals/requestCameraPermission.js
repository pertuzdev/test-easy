import { PermissionsAndroid } from 'react-native';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';

async function requestCameraPermission(callback) {
  const result = await PermissionsAndroid.check(PermissionsAndroid.PERMISSIONS.CAMERA);
  if (!result) {
    try {
      const granted = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.CAMERA, {
        title: 'Permiso de cámara',
        message:
          'Necesitamos acceso a su cámara ' + 'para que podamos analizar sus signos vitales.',
        buttonNeutral: 'Pregúntame Luego',
        buttonNegative: 'Cancelar',
        buttonPositive: 'OK',
      });
      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        callback(true);
      } else {
        callback(false);
      }
    } catch (err) {
      console.warn(err);
      firebase.crashlytics().log('Failed requestCameraPermission()');
      firebase.crashlytics().recordError(err);
    }
  } else {
    callback(result);
  }
}
export default requestCameraPermission;
