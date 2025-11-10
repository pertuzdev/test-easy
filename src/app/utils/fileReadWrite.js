import RNFS from 'react-native-fs';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';

export const appDirectory = `${RNFS.DocumentDirectoryPath}/EasyMd`;

export async function createAppDirectory() {
  try {
    const directoryExists = await RNFS.exists(appDirectory);
    if (!directoryExists) {
      await RNFS.mkdir(appDirectory);
    }
  } catch (error) {
    firebase.crashlytics().log('createAppDirectory() Error while creating app directory');
    firebase.crashlytics().recordError(error);
  }
}
