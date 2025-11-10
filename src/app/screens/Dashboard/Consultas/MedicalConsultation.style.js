import { StyleSheet } from 'react-native';
import { colors, font, hp } from '../../../utils';

export const styles = StyleSheet.create({
  btnBoxStyle: {
    height: hp(40),
  },
  btnBoxStyleSecondary: {
    height: hp(40),
    backgroundColor: colors.cancelSecondaryColor,
  },
  btnBoxTextStyle: {
    ...font(400, 16),
  },
  btnBoxTextStyleSecondary: {
    ...font(400, 16, colors.boxColor),
  },
});
