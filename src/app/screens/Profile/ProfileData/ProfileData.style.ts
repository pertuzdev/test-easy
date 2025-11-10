import { StyleProp, StyleSheet, ViewStyle } from 'react-native';
import { colors, font, hp, pixel, wp } from '../../../utils';

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.whiteColor, paddingTop: hp(40), gap: hp(24) },
  mainContainer: { paddingHorizontal: wp(30), gap: 16, paddingBottom: hp(80), marginTop: hp(24) },
  updateAvatarContainer: {
    position: 'absolute',
    height: pixel(31),
    width: pixel(31),
    bottom: pixel(10),
    right: pixel(-5),
  },
  profileImageContainer: {
    height: pixel(100),
    width: pixel(100),
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 0.1,
    borderColor: colors.descriptionColor,
    backgroundColor: colors.boxColor,
    borderRadius: 500,
  },
  image: { height: pixel(100), width: pixel(100), borderRadius: 500 },
  imageContainer: { alignItems: 'center' },
  rbSheetForgetContainer: {
    marginBottom: hp(20),
    width: wp(328),
    justifyContent: 'center',
    marginTop: hp(20),
    gap: hp(20),
  },
  buttonTextStyles: { ...font(400, 16) },
  modalContainer: {
    backgroundColor: colors.whiteColor,
    paddingVertical: hp(20),
    paddingHorizontal: wp(36),
    alignItems: 'center',
    gap: 12,
    width: '90%',
    borderRadius: 12,
  },
  cameraIconStyle: {
    backgroundColor: colors.boxColor,
    borderWidth: 0.2,
    height: pixel(31),
    width: pixel(31),
    borderRadius: pixel(31),
  },
  btnContainer: {
    width: '40%',
    paddingTop: hp(30),
  },
  scrollContainer: {
    alignItems: 'center',
    gap: 20,
    paddingVertical: hp(20),
  },
  centeredText: {
    ...font(600, 16, colors.primaryColor1),
    width: '80%',
    textAlign: 'center',
  },
  closeIconContainer: {
    alignSelf: 'flex-end',
  },
  checkEmailImage: {
    height: 100,
    width: 110,
  },
  textPassChange: {
    ...font(600, 14, colors.primaryColor1),
  },
  centeredLinkText: {
    ...font(600, 14, colors.primaryColor1),
    textAlign: 'center',
  },
});

export const customStyles: {
  wrapper?: StyleProp<ViewStyle>;
  container?: StyleProp<ViewStyle>;
  draggableIcon?: StyleProp<ViewStyle>;
} = {
  wrapper: {
    backgroundColor: '#5D6C70',
  },
  container: {
    borderTopRightRadius: 12,
    borderTopLeftRadius: 12,
    padding: pixel(20),
  },
  draggableIcon: {
    backgroundColor: colors.whiteColor,
  },
};
