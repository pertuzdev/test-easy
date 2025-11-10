import { Linking } from 'react-native';
import { SUPPORT_URL } from '@env';

export function supportContactUrl() {
  Linking.openURL(SUPPORT_URL);
}
