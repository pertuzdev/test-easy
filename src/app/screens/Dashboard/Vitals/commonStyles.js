import { StyleSheet } from 'react-native';
import { RFValue } from 'react-native-responsive-fontsize';
import { hp, wp, font } from '../../../utils';
const common_styles = StyleSheet.create({
  container: {
    backgroundColor: '#EF2E4F',
    paddingHorizontal: wp(25),
    justifyContent: 'center',
    alignItems: 'center',
  },
  btn: {
    backgroundColor: '#13A5E4',
    borderRadius: RFValue(18, 896),
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: hp(42),
  },
  image: {
    width: wp(259),
    height: hp(330),
    marginTop: hp(11),
    marginBottom: hp(5),
  },
  btn_text: {
    ...font(400, 18),
  },
});
export default common_styles;
