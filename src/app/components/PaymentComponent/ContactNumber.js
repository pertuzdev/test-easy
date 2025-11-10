import { Keyboard, StyleSheet, Text, View } from 'react-native';
import React, { useState } from 'react';
import FormInput from '../input/FormInput';
import PrimaryButton from '../PrimaryButton';
import { hp, colors, font, commonStyles } from '../../utils';
import { useSelector } from 'react-redux';
import { Formik } from 'formik';
import { contactNumberValidation } from '../../utils/validations/validationSchema';
import { PersonalInfo } from '../../services/ScreenAPI/PersonalInfoAPI';
import { notify } from '../../utils/notifications';
import { useTranslation } from 'react-i18next';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';

export default function ContactNumber() {
  const { t } = useTranslation();
  const { token, userData } = useSelector((store) => store.loginSignupReducer);
  const [isLoading, setIsLoading] = useState(false);

  // Update the Personal Information
  async function UpdateData(values) {
    setIsLoading(true);

    try {
      let dataPayload = {
        firstName: userData?.first_name || '',
        lastName: userData?.last_name || '',
        phoneNum: values.phoneNumber ? values.phoneNumber.trim() : '',
        identification: userData?.type_of_identification || '',
        identity_code: userData?.identification_code || '',
        token,
      };
      if (userData?.date_of_birth !== null || userData?.date_of_birth !== '') {
        dataPayload.birthDate = userData?.date_of_birth;
      }
      await PersonalInfo(dataPayload)
        .then(() => {
          notify({ type: 'success', title: t('profile.update_success') });
        })
        .catch((err) => {
          firebase.crashlytics().log('Error updating contact number from PaymentOrderScreen');
          firebase.crashlytics().recordError(err);
        });
    } catch (error) {
      firebase.crashlytics().log('Error updating contact number from PaymentOrderScreen');
      firebase.crashlytics().recordError(error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.detailsContainer}>
        <Text style={styles.titleText}>{t('contactNumber.title')}</Text>
        <Formik
          enableReinitialize
          validationSchema={contactNumberValidation}
          initialValues={{
            phoneNumber: userData?.phone_number || '',
          }}
          onSubmit={(values) => {
            Keyboard.dismiss();
            UpdateData(values);
          }}
        >
          {({ handleChange, handleSubmit, touched, errors, values, handleBlur }) => (
            <>
              <FormInput
                placeholder={t('contactNumber.placeholder')}
                error={errors.phoneNumber && touched.phoneNumber}
                onBlur={handleBlur('phoneNumber')}
                value={values.phoneNumber}
                onChangeText={handleChange('phoneNumber')}
                errorMessage={errors.phoneNumber}
                color={colors.descriptionColor}
                errorBorder={
                  errors.phoneNumber && touched.phoneNumber && commonStyles.errorBoxBorderColor
                }
                edit={!isLoading}
              />
              <View style={{ width: '50%' }}>
                <PrimaryButton
                  title={t('contactNumber.updateButton')}
                  buttonStyles={{
                    height: hp(40),
                  }}
                  loading={isLoading}
                  textStyles={{ ...font(400, 14, colors.whiteColor) }}
                  onPress={() => handleSubmit()}
                />
              </View>
            </>
          )}
        </Formik>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.mainColor,
    padding: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  detailsContainer: {
    gap: 10,
    width: '90%',
  },
  titleText: {
    ...font(600, 14, colors.primaryColor1),
  },
});
