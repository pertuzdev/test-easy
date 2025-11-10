import { StyleSheet, View } from 'react-native';
// utils
import { colors, hp, pixel } from '../utils';
// services
import '@react-native-firebase/crashlytics';

function Vivanta() {

  return (
    <View style={styles.container} />
  );
}
export default Vivanta;

const styles = StyleSheet.create({
  container: { flex: 1, padding: pixel(40), marginTop: hp(40), backgroundColor: colors.whiteColor },
});
