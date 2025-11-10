import { notify } from '../utils/notifications';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';

// graphql error handler
export default function errorHandler(title, ...args) {
  args.forEach((err) => {
    if (err?.graphQLErrors || err?.message) {
      const description = err?.graphQLErrors[0]?.message || err.message;
      if (
        description === 'jwt expired' ||
        description === 'Network request failed' ||
        description === 'Token invalido' ||
        description === 'Token Invalido' ||
        description === 'TokenExpiredError: jwt expired'
      ) {
        return;
      }
      try {
        notify({
          type: 'error',
          title,
          description,
        });
      } catch (error) {
        firebase.crashlytics().log('errorHandler notify(type: "error") error');
        firebase.crashlytics().recordError(error);
      }
    }
  });
}
