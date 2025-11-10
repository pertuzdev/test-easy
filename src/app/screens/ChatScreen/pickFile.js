import {
  pick,
  types,
  isErrorWithCode,
  errorCodes,
} from '@react-native-documents/picker';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';
import { notify } from '../../utils/notifications';


const fallbackT = (key) => {
  if (__DEV__) {
    console.warn(`Missing translation for key: ${key}`);
  }
  return key;
};

export default async function pickFile({
  t = fallbackT,
} = {}) {
  try {
    const [result] = await pick({
      type: [
        types.pdf,
        types.images,
        types.video,
      ],
    });

    if (result) {
      return {
        uri: result.uri,
        name: result.name,
        type: result.type,
        size: result.size,
      };
    }
  } catch (error) {
    if (isErrorWithCode(error)) {
      switch (error.code) {
        case errorCodes.IN_PROGRESS:
          notify({
            title: t('pick_file.picker_in_progress_title'),
            description: t('pick_file.picker_in_progress_message'),
            type: 'info',
          });
          break;
        case errorCodes.UNABLE_TO_OPEN_FILE_TYPE:
          notify({
            title: t('pick_file.unable_to_open_title'),
            description: t('pick_file.unable_to_open_message'),
            type: 'error',
          });
          break;
        case errorCodes.OPERATION_CANCELED:
          notify({
            title: t('pick_file.operation_canceled_title'),
            description: t('pick_file.operation_canceled_message'),
            type: 'info',
          });
          break;
        default:
          firebase.crashlytics().log('Error picking a file from pickFile');
          firebase.crashlytics().recordError(error);
      }
    } else {
      firebase.crashlytics().log('Error picking a file from pickFile');
      firebase.crashlytics().recordError(error);
    }
  }

  return null;
}
