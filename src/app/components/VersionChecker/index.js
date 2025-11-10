import React, { useEffect } from 'react';
import { Alert, Linking, BackHandler } from 'react-native';
import VersionCheck from 'react-native-version-check';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';

export default function VersionChecker({ children }) {
  const checkVersion = async () => {
    try {
      // Checks the latest version on stores
      let updateNeeded = await VersionCheck.needUpdate();
      if (updateNeeded && updateNeeded.isNeeded) {
        Alert.alert(
          'Por favor actualice',
          'Tendrás que actualizar tu aplicación a la última versión para seguir usándola.',
          [
            {
              text: 'Cancelar',
            },
            {
              text: 'Actualizar',
              onPress: () => {
                BackHandler.exitApp();
                Linking.openURL(updateNeeded.storeUrl);
              },
            },
          ],
          { cancelable: true }
        );
      }
    } catch (err) {
      firebase.crashlytics().log('checkVersion() failed');
      firebase.crashlytics().recordError(err);
    }
  };
  useEffect(() => {
    checkVersion();
  }, []);
  return <>{children}</>;
}
