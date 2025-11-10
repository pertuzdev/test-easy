import React from 'react';
import { Image, ImageBackground, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { OopsBackground, OopsErrroIcon } from '../../../assets/icons';
import { colors, hp, wp, font, pixel } from '../../utils';
import PrimaryButton from '../PrimaryButton';
import { useTranslation } from 'react-i18next';
import { goBack, navigate } from '../../navigation/RouterServices';
import GenericIcon from '../vector_icon/GenericIcon';
import { View } from 'react-native';
import { supportContactUrl } from '../../services/supportContact';

const PaymentErrorPage = (props) => {
  const { t } = useTranslation();
  return (
    <ImageBackground source={OopsBackground} style={styles.container}>
      <View style={styles.backStyle}>
        <TouchableOpacity onPress={() => goBack()}>
          <GenericIcon
            name={'chevron-left'}
            style={styles.iconStyle}
            isMaterialCommunityIcons={true}
          />
        </TouchableOpacity>
      </View>
      <Image source={OopsErrroIcon} style={styles.image} resizeMode="contain" />
      <Text style={styles.description}>{t('Error.ErrorText')}</Text>
      <PrimaryButton
        textStyles={styles.primaryButtonText}
        title={t('Error.buttonSecondary')}
        buttonStyles={styles.primaryButton}
        onPress={() => {
          supportContactUrl();
        }}
      />
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  iconStyle: {
    fontSize: pixel(35),
    color: '#000',
  },
  backStyle: {
    position: 'absolute',
    paddingVertical: 10,
    flexDirection: 'row',
    width: '100%',
    paddingHorizontal: wp(10),
    top: 60,
    left: 15,
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.transparentColor,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    height: hp(270),
    width: wp(270),
  },
  description: {
    ...font(400, 14, colors.descriptionColor),
    textAlign: 'center',
    marginBottom: 50,
    marginTop: 10,
    width: wp(300),
    lineHeight: 25,
  },
  primaryButtonText: {
    ...font(400, 16, colors.primaryColor1),
  },
  primaryButton: {
    width: wp(300),
    marginBottom: hp(20),
  },
  secondaryButtonText: {
    ...font(400, 12, colors.primaryColor1),
  },
  secondaryButton: {
    width: wp(300),
    backgroundColor: colors.whiteColor,
    borderWidth: 1,
    borderColor: colors.primaryColor1,
  },
});

export default PaymentErrorPage;
