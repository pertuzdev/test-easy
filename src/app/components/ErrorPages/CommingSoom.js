import { Alert } from 'react-native';

export default function showAlert(
  title = 'Muy pronto...',
  description = 'Actualmente estamos trabajando en esta página'
) {
  Alert.alert(title, description, [{ text: 'OK', onPress: () => {} }], { cancelable: false });
}
