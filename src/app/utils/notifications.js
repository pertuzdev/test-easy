import Toast from 'react-native-toast-message';

export function notify({
  title = '',
  description = '',
  type = '',
  position = 'bottom',
  visibilityTime = 3500,
  onPress = () => {},
}) {
  const autoHide = true;
  const topOffset = 30;
  const bottomOffset = 40;

  Toast.show({
    type,
    position,
    text1: title,
    text2: description,
    visibilityTime,
    autoHide,
    topOffset,
    bottomOffset,
    onPress,
  });
}
