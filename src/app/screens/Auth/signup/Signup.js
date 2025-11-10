import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Image, Keyboard, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
// Assets
import { ArrowDown } from '../../../../assets';
import { logo } from '../../../../assets/icons';
import { Nicaragua } from '../../../../assets/icons/countries';
// Utils
import commonStyles from '../../../utils/commonStyles';
import { signupSchema } from '../../../utils/validations/validationSchema';
import { colors, font, hp, pixel, wp } from '../../../utils';
// Components
import { CloseIconCircle, FormInput, Input, PrimaryButton } from '../../../components';
// API
import { Register } from '../../../services/ScreenAPI/Register';
import { Formik } from 'formik';
// router
import { navigate } from '../../../navigation/RouterServices';
// redux
import { useDispatch, useSelector } from 'react-redux';
import {
  setRegisterToken,
  setSocialLoginData,
  setUserData,
} from '../../../redux/LoginSignup/LoginSignupSlice';
import { parsePhoneNumberFromString } from 'libphonenumber-js';
import CountryModal from '../../welcome/CountryModal';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';
import { MedicalDataDropDownInput } from '../../Profile/MedicalData';

export default function Signup() {
  const { t } = useTranslation();
  const { socialLoginData } = useSelector((store) => store.loginSignupReducer);
  const [currentCountry, setCurrentCountry] = useState({
    code: 'NI',
    flag: Nicaragua,
    name: 'Nicaragua',
  });
  const [loading, setLoading] = useState(false);
  const [isValid1, setIsValid1] = useState(true);
  const [nationality, setNationality] = useState('');
  const [identity, setIdentity] = useState('');
  const [identityError, setIdentityError] = useState(false);
  const [nationalityError, setNationalityError] = useState(false);
  const [showNationalityModal, setShowNationalityModal] = useState(false);
  const [loginPageInitialValue, setLoginPageInitialValue] = useState({
    firstName: '',
    lastName: '',
    phoneNumber: '',
    email: '',
    password: '',
    confirmPassword: '',
    nationality: '',
    identifyCode: '',
  });
  const dispatch = useDispatch();
  const [phoneNumberValue, setPhoneNumberValue] = useState('');
  const [showCountryModal, setShowCountryModal] = useState(false);

  useEffect(() => {
    if (socialLoginData !== null) {
      setLoginPageInitialValue((prevState) => ({
        ...prevState,
        first_name: socialLoginData?.first_name,
        last_name: socialLoginData?.last_name,
        email: socialLoginData?.email,
      }));
    }
  }, []);

  async function onSignup(values, resetForm) {
    values.phoneNumber = phoneNumberValue;
    values.nationality = nationality;
    setLoading(true);
    try {
      let request = {};
      let isDuiRequired = false;
      if (nationality === 'El Salvador') {
        request = {
          email: values.email.trim(),
          password: values.password.trim(),
          confirmPassword: values.confirmPassword.trim(),
          firstName: values.firstName.trim(),
          lastName: values.lastName.trim(),
          phoneNumber: values.phoneNumber.trim(),
          nationality: values.nationality,
          identification: identity,
          identity_code: values.identifyCode.trim(),
        };
        isDuiRequired = true;
      } else {
        request = {
          email: values.email.trim(),
          password: values.password.trim(),
          confirmPassword: values.confirmPassword.trim(),
          firstName: values.firstName.trim(),
          lastName: values.lastName.trim(),
          phoneNumber: values.phoneNumber.trim(),
          nationality: values.nationality,
        };
      }
      const res = await Register(request, isDuiRequired);
      setLoading(false);
      if (res.data?.access_token) {
        Promise.all(
          dispatch(setRegisterToken(res.data?.access_token)),
          dispatch(setUserData(res?.data?.user)),
          dispatch(setSocialLoginData(null))
        );
        navigate('AfterSignupBaner');
        setPhoneNumberValue('');
        resetForm();
      }
    } catch (err) {
      setLoading(false);
      firebase.crashlytics().log('Register() error');
      firebase.crashlytics().recordError(err);
    } finally {
      setLoading(false);
    }
  }

  function validatePhoneNumber(phoneNumber, country) {
    try {
      const phoneNumberObj = parsePhoneNumberFromString(phoneNumber, country);
      if (phoneNumberObj && phoneNumberObj.isValid()) {
        setIsValid1(true);
        setPhoneNumberValue(phoneNumber);
      } else {
        setIsValid1(false);
      }
    } catch (error) {
      firebase.crashlytics().log('validatePhoneNumber() error');
      firebase.crashlytics().recordError(error);
      throw new error();
    }
    return false;
  }

  const handleGenderSelection = (selectedItem) => {
    if (selectedItem) {
      setIdentityError(false);
    }
    setIdentity(selectedItem);
  };

  const getIdLabel = () => {
    if (nationality === 'El Salvador') {
      return t('profile.id_dui');
    } else {
      return t('profile.id');
    }
  };

  const identificationData = {
    passport: t('profile.passport'),
    id: getIdLabel(),
  };

  const getIdPlaceholder = () => {
    if (nationality === 'El Salvador') {
      return '00200033-1';
    } else {
      return '001 000000 0020W';
    }
  };

  const isValidForSubmit = (values, resetForm) => {
    if (nationality === 'El Salvador' && identityError) {
      return;
    }
    if (isValid1 && !nationalityError) {
      onSignup(values, resetForm);
    }
  };

  return (
    <KeyboardAwareScrollView
      style={{ flex: 1 }}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
      extraScrollHeight={2}
    >
      <View style={styles.closeIconContainer}>
        <CloseIconCircle
          containerStyle={styles.closeIconStyle}
          iconSize={pixel(26)}
          onPress={() => {
            dispatch(setSocialLoginData(null));
            navigate('WelcomeScreen');
          }}
        />
      </View>

      <View style={styles.logoCenter}>
        <Image source={logo} style={styles.logo} />
        <Text style={styles.addYourData}>{t('SignUp.add_your_data')}</Text>
      </View>

      <Formik
        enableReinitialize
        initialValues={loginPageInitialValue}
        validationSchema={signupSchema(nationality === 'El Salvador')}
        onSubmit={(values, { resetForm }) => {
          Keyboard.dismiss();
          isValidForSubmit(values, resetForm);
        }}
      >
        {({ handleChange, handleSubmit, touched, errors, values, handleBlur }) => (
          <View style={styles.inputContainer}>
            <FormInput
              label={t('personal.name') + ' *'}
              placeholder=""
              error={errors.firstName && touched.firstName}
              onBlur={handleBlur('firstName')}
              value={values.firstName}
              onChangeText={handleChange('firstName')}
              errorMessage={errors.firstName}
              color={colors.secondaryColor2}
              errorBorder={
                touched.firstName && errors.firstName && commonStyles.errorBoxBorderColor
              }
            />
            <FormInput
              label={t('personal.last_name') + ' *'}
              placeholder=""
              error={errors.lastName && touched.lastName}
              onChangeText={handleChange('lastName')}
              onBlur={handleBlur('lastName')}
              value={values.lastName}
              errorMessage={errors.lastName}
              color={colors.secondaryColor2}
              errorBorder={errors.lastName && touched.lastName && commonStyles.errorBoxBorderColor}
            />
            <>
              <FormInput
                label={t('personal.residence') + ' *'}
                placeholder="Nicaragua"
                error={nationalityError}
                onChangeText={handleChange('nationality')}
                onBlur={handleBlur('nationality')}
                color={colors.descriptionColor}
                value={nationality}
                errorMessage={errors.nationality}
                errorBorder={nationalityError && commonStyles.errorBoxBorderColor}
                IconRight={ArrowDown}
                onInputPress={() => setShowNationalityModal(true)}
                RightIconPress={() => setShowNationalityModal(true)}
                edit={false}
              />
              {!nationalityError ? null : (
                <Text style={{ ...font(400, 14, 'red'), marginTop: hp(-30) }}>
                  {t('SignUp.nationality_validation')}
                </Text>
              )}
            </>

            <View style={styles.phoneNumbelabel}>
              <Text style={{ ...font(400, 14, colors.descriptionColor) }}>
                {t('form.cell_phone') + ' *'}
              </Text>
              <View style={{ flexDirection: 'row', gap: 10 }}>
                <TouchableOpacity
                  style={styles.countryContainer}
                  onPress={() => setShowCountryModal(true)}
                >
                  <Image source={currentCountry?.flag} style={styles.flagImage} />
                  <ArrowDown />
                </TouchableOpacity>
                <View style={{ flex: 1 }}>
                  <Input
                    placeholder=""
                    value={phoneNumberValue}
                    onChangeText={(txt) => {
                      const regex = /[^\d]/g;
                      const replacedTxt = txt.replace(regex, '');

                      setPhoneNumberValue(replacedTxt);
                      validatePhoneNumber(replacedTxt, currentCountry?.code);
                    }}
                    keyboardType={'number-pad'}
                    errorBorder={!isValid1 && commonStyles.errorBoxBorderColor}
                  />
                  {isValid1 ? null : (
                    <Text style={{ ...font(400, 14, 'red') }}>
                      {t('SignUp.phone_number_validation')}
                    </Text>
                  )}
                </View>
              </View>
            </View>

            {nationality === 'El Salvador' && (
              <>
                <MedicalDataDropDownInput
                  label={t('profile.identification')}
                  onSelect={handleGenderSelection}
                  data={Object.values(identificationData)}
                  placeholder={' '}
                />
                {identityError && (
                  <Text style={{ ...font(400, 14, 'red'), marginTop: hp(-10) }}>
                    {t('SignUp.gender_validation')}
                  </Text>
                )}

                <FormInput
                  label={t('profile.identifyCode')}
                  placeholder={getIdPlaceholder()}
                  labelText={{ color: colors.primaryColor1 }}
                  error={errors.identifyCode && touched.identifyCode}
                  value={values.identifyCode}
                  onChangeText={handleChange('identifyCode')}
                  onBlur={handleBlur('identifyCode')}
                  errorMessage={errors.identifyCode}
                  color={colors.descriptionColor}
                  errorBorder={
                    errors.identifyCode &&
                    touched.identifyCode &&
                    commonStyles.errorBoxBorderColor
                  }
                />
              </>
            )}

            <FormInput
              label={t('Email' + ' *')}
              placeholder=""
              error={errors.email && touched.email}
              value={values.email}
              onChangeText={handleChange('email')}
              onBlur={handleBlur('email')}
              edit={socialLoginData ? false : true}
              errorMessage={errors.email}
              color={colors.secondaryColor2}
              keyboardType={'email-address'}
              errorBorder={errors.email && touched.email && commonStyles.errorBoxBorderColor}
            />

            <FormInput
              label={t('form.password') + ' *'}
              placeholder=""
              error={errors.password && touched.password}
              value={values.password}
              onChangeText={handleChange('password')}
              onBlur={handleBlur('password')}
              errorMessage={errors.password}
              color={colors.secondaryColor2}
              errorBorder={errors.password && touched.password && commonStyles.errorBoxBorderColor}
            />

            <FormInput
              label={t('form.confirm_your_password') + ' *'}
              placeholder=""
              error={errors.confirmPassword && touched.confirmPassword}
              value={values.confirmPassword}
              onChangeText={handleChange('confirmPassword')}
              onBlur={handleBlur('confirmPassword')}
              errorMessage={errors.confirmPassword}
              color={colors.secondaryColor2}
              errorBorder={
                errors.confirmPassword &&
                touched.confirmPassword &&
                commonStyles.errorBoxBorderColor
              }
            />

            <PrimaryButton
              title={t('primary_Button.following')}
              loading={loading}
              buttonStyles={styles.buttonStyles}
              textStyles={styles.textStyles}
              onPress={() => {
                if (phoneNumberValue === '') {
                  setIsValid1(false);
                }
                if (!nationality) {
                  setNationalityError(true);
                }
                if (nationality === 'El Salvador' && !identity){
                  setIdentityError(true);
                }
                handleSubmit();
              }}
            />
          </View>
        )}
      </Formik>
      <CountryModal
        isVisible={showCountryModal}
        onClose={() => setShowCountryModal(false)}
        setisVisible={() => setShowCountryModal(false)}
        setCountry={(val) => {
          setPhoneNumberValue('');
          setCurrentCountry(val);
        }}
      />
      <CountryModal
        isVisible={showNationalityModal}
        onClose={() => setShowNationalityModal(false)}
        setisVisible={() => setShowNationalityModal(false)}
        setCountry={(val) => {
          setNationality(val?.name);
          setNationalityError(false);
        }}
      />
    </KeyboardAwareScrollView>
  );
}

const styles = StyleSheet.create({
  closeIconContainer: { alignSelf: 'flex-end' },
  closeIconStyle: { height: hp(34), width: wp(34) },
  flagButtonStyles: {
    height: hp(40),
    backgroundColor: colors.textInputColor,
    borderRadius: 12,
    alignItems: 'center',
  },
  phoneNumbeTextInput: {
    ...font(400, 14, colors.primaryColor1),
    height: hp(50),

    marginLeft: wp(-10),
    alignItems: 'center',
    borderRadius: 12,
  },
  phoneNumbeTextContainer: {
    height: hp(40),
    alignItems: 'center',
    borderRadius: 12,
    marginLeft: wp(12),
    borderWidth: 1,
    backgroundColor: colors.textInputColor,
  },
  phoneNumbeContainer: {
    height: hp(40),
    borderRadius: 12,
    backgroundColor: colors.backgroundColor,
  },
  phoneNumbelabel: { gap: 6 },
  inputContainer: {
    marginBottom: hp(10),
    width: wp(328),
    justifyContent: 'center',
    marginTop: hp(20),
    gap: hp(15),
  },
  logoCenter: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: hp(10),
  },
  logo: {
    width: wp(52),
    height: hp(45),
    aspectRatio: 1,
  },
  container: {
    flexGrow: 1,
    alignItems: 'center',
    backgroundColor: colors.backgroundColor,
    padding: 16,
    paddingTop: hp(45),
  },
  buttonStyles: {
    backgroundColor: colors.mainColor,
    borderColor: colors.primaryColor1,
    borderRadius: 16,
    marginTop: hp(5),
  },
  textStyles: {
    ...font(400, 16, colors.primaryColor1),
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
    gap: 0,
  },
  cross: {
    width: wp(30),
    height: hp(30),
    justifyContent: 'flex-end',
  },
  countryContainer: {
    width: wp(60),
    height: hp(45),
    flexDirection: 'row',
    alignItems: 'center',
    gap: pixel(10),
    justifyContent: 'center',
    borderRadius: pixel(12),
    backgroundColor: colors.textInputColor,
    padding: 10,
  },
  addYourData: { ...font(600, 20), marginVertical: hp(25) },
  flagImage: {
    width: pixel(25),
    height: pixel(25),
    marginBottom: 5,
    borderRadius: 25,
    marginTop: 5,
  },
});
