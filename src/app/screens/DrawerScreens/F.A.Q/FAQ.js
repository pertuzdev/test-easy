import React from 'react';
import { View, Text, SafeAreaView, StyleSheet } from 'react-native';
import { CommonHeader, PrimaryButton } from '../../../components';
import { navigate } from '../../../navigation/RouterServices';
import { colors, hp, font, wp } from '../../../utils';
import { useTranslation } from 'react-i18next';

function FAQ() {
  const { t } = useTranslation();

  return (
    <SafeAreaView style={styles.container}>
      <CommonHeader title={t('faq.title')} />
      <View style={styles.contentContainer}>
        <Text style={styles.descriptionText}>
          {t('faq.description')}
        </Text>
        <View style={styles.buttonContainer}>
          <PrimaryButton
            title={t('faq.general_questions')}
            onPress={() => navigate('MoreDetails', { type: 1, name: 'Preguntas Generales' })}
            textStyles={styles.buttonText}
          />
          <PrimaryButton
            title={t('faq.easyMD_coupons')}
            onPress={() => navigate('MoreDetails', { type: 2, name: 'Cupones ' })}
            textStyles={styles.buttonText}
          />
          <PrimaryButton
            title={t('faq.easyCreditos')}
            onPress={() => navigate('MoreDetails', { type: 3, name: 'EasyCreditos' })}
            textStyles={styles.buttonText}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundColor,
    paddingTop: hp(40),
  },
  contentContainer: {
    paddingHorizontal: wp(20),
    gap: hp(24),
    marginTop: hp(36),
  },
  descriptionText: {
    ...font(400, 14, colors.descriptionColor),
    textAlign: 'center',
  },
  buttonContainer: {
    backgroundColor: colors.boxColor,
    paddingHorizontal: wp(20),
    gap: hp(12),
    paddingVertical: hp(12),
    borderRadius: 12,
  },
  buttonText: {
    ...font(400, 16),
  },
});

export default FAQ;
