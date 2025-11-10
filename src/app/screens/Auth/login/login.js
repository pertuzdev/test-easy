import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Keyboard } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import RBSheet from 'react-native-raw-bottom-sheet';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { Formik } from 'formik';
// Components
import { PrimaryButton, FormInput, CloseIconCircle, GenericIcon } from '../../../components';
import ModalComponent from '../../../components/GenericModal/ModalComponent';

// Utils
import { hp, wp, font, colors, pixel, commonStyles } from '../../../utils';
import { forgotSchema, loginSchema } from '../../../utils/validations/validationSchema';
// Assets
import { ArrowLeft, logo } from '../../../../assets/icons';
import { CheckEmail, LoginScreen } from '../../../../assets/image';
// api
import { forgetPassword, login } from '../../../services/ScreenAPI/loginScreenAPI';
// redux
import { setCredit, setToken, setUserData } from '../../../redux/LoginSignup/LoginSignupSlice';
// routes
import { goBack } from '../../../navigation/RouterServices';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';

function Login() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const refRBSheet = useRef();
  const formikRef = useRef();
  const [loading, setLoading] = useState(false);
  const [forgotLoading, setForgotLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isModalVisible, setModalVisible] = useState(false);
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);

  // handle the login
  async function onLogin(values, resetform) {
    setLoading(true);
    login({ email: values.email.trim(), password: values.password.trim() })
      .then(async (res) => {
        if (res.data?.access_token) {
          firebase.crashlytics().setUserId(`${res?.data?.user?.id}`);
          await Promise.all([
            dispatch(setUserData(res?.data?.user)),
            dispatch(setCredit(res?.data?.credits)),
            dispatch(setToken(res.data?.access_token)),
          ]);
          setTimeout(() => setLoading(false), 1050); // Combined both setTimeouts
        }
        resetform();
      })
      .catch((error) => {
        firebase.crashlytics().recordError(error);
        setLoading(false);
      });
  }

  // handle the Forget password
  async function onForgetPassword(value, resetForm) {
    Keyboard.dismiss();
    setForgotLoading(true);
    try {
      await forgetPassword({ forgotEmail: value.email.trim() });
      setTimeout(() => {
        refRBSheet.current.close();
        setTimeout(() => {
          setModalVisible(true);
        }, 800);
      }, 300);
    } catch (error) {
      setForgotLoading(false);
      firebase.crashlytics().log('onForgetPassword() error');
      firebase.crashlytics().recordError(error);
    } finally {
      setForgotLoading(false);
    }
  }

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener('keyboardDidShow', () => {
      setKeyboardVisible(true);
    });
    const keyboardDidHideListener = Keyboard.addListener('keyboardDidHide', () => {
      setKeyboardVisible(false);
    });

    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);

  return (
    <>
      <KeyboardAwareScrollView
        style={styles.keyboardAvoidContainer}
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        extraScrollHeight={hp(2)}
      >
        <View style={styles.topImage}>
          <Image source={LoginScreen} style={styles.Image} />
        </View>
        <TouchableOpacity onPress={() => goBack()} style={styles.backButtonStyle}>
          <ArrowLeft />
        </TouchableOpacity>
        <View style={[styles.headingContainer, { marginBottom: isKeyboardVisible ? 0 : 30 }]}>
          <View style={styles.logoCenter}>
            <Image source={logo} style={styles.logo} />
            <Text style={styles.headingText}>{t('Login.login')}</Text>
          </View>
          <Formik
            enableReinitialize
            innerRef={formikRef}
            initialValues={{
              email: '',
              password: '',
            }}
            validationSchema={loginSchema}
            onSubmit={(values, { resetform }) => {
              Keyboard.dismiss();
              onLogin(values, resetform);
            }}
          >
            {({ handleChange, handleBlur, handleSubmit, touched, errors, values }) => (
              <View style={styles.inputContainer}>
                <FormInput
                  label={t('Email') + ' *'}
                  placeholder=""
                  value={values.email}
                  onChangeText={(text) => handleChange('email')(text.toLowerCase())}
                  containerBoxStyle={styles.boxContainer}
                  color={colors.secondaryColor2}
                  error={errors.email && touched.email}
                  errorMessage={errors.email}
                  errorBorder={errors.email && touched.email && commonStyles.errorBoxBorderColor}
                />
                <FormInput
                  label={t('form.password') + ' *'}
                  placeholder=""
                  error={errors.password && touched.password}
                  value={values.password}
                  onChangeText={handleChange('password')}
                  errorMessage={errors.password}
                  containerBoxStyle={styles.boxContainer}
                  color={colors.secondaryColor2}
                  errorBorder={
                    errors.password && touched.password && commonStyles.errorBoxBorderColor
                  }
                  IconRight={() => (
                    <GenericIcon
                      name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                      isMaterialCommunityIcons
                      style={{ fontSize: pixel(24), color: colors.descriptionColor }}
                    />
                  )}
                  secureTextEntry={!showPassword}
                  RightIconPress={() => setShowPassword(!showPassword)}
                />
                <View style={[styles.center, { padding: 16 }]}>
                  <PrimaryButton
                    title={t('primary_Button.login')}
                    buttonStyles={styles.buttonStyles}
                    textStyles={styles.textStyles}
                    loading={loading}
                    onPress={() => handleSubmit()}
                  />
                </View>
                <TouchableOpacity style={[styles.center]} onPress={() => refRBSheet.current.open()}>
                  <Text style={{ ...font(400, 14) }}>{t('Login.forget_password')}</Text>
                </TouchableOpacity>
              </View>
            )}
          </Formik>
        </View>
      </KeyboardAwareScrollView>
      <RBSheet
        ref={refRBSheet}
        height={hp(350)}
        closeOnPressMask={false}
        customStyles={customStyles}
      >
        <View style={{ alignItems: 'center', gap: 20, paddingVertical: hp(20) }}>
          <Text style={styles.loginInterStyle}>{t('Login.enter_email')}</Text>
          <Formik
            initialValues={{
              email: '',
            }}
            validationSchema={forgotSchema}
            onSubmit={(values, { resetform }) => {
              onForgetPassword(values, resetform);
            }}
          >
            {({ handleChange, handleSubmit, touched, errors, values }) => (
              <View style={styles.rbSheetForgetContainer}>
                <FormInput
                  label={t('Email') + ' *'}
                  placeholder=""
                  error={errors.email && touched.email}
                  value={values.email}
                  onChangeText={(text) => handleChange('email')(text.toLowerCase())}
                  errorMessage={errors.email}
                  color={colors.secondaryColor2}
                  errorBorder={errors.email && touched.email && commonStyles.errorBoxBorderColor}
                />
                <PrimaryButton
                  title={t('Login.reset_password')}
                  textStyles={{ ...font(400, 16, colors.primaryColor1) }}
                  loading={forgotLoading}
                  loadingColor={colors.whiteColor}
                  onPress={() => handleSubmit()}
                />
                <PrimaryButton
                  title={t('primary_Button.cancel')}
                  buttonStyles={{
                    backgroundColor: colors.whiteColor,
                  }}
                  textStyles={{ ...font(400, 16, colors.primaryColor1) }}
                  onPress={() => refRBSheet.current.close()}
                />
              </View>
            )}
          </Formik>
        </View>
      </RBSheet>
      <ModalComponent isVisible={isModalVisible}>
        <View style={styles.modelComStyle}>
          <View style={{ position: 'absolute', right: 10, top: 10 }}>
            <CloseIconCircle
              iconSize={30}
              containerStyle={{ alignSelf: 'flex-end', height: 50, width: 50 }}
              onPress={() => {
                setModalVisible(false);
                formikRef.current?.resetForm();
              }}
            />
          </View>
          <View style={{ alignItems: 'center', justifyContent: 'center', gap: 12 }}>
            <Image source={CheckEmail} style={{ height: 100, width: 120 }} />
            <Text style={{ ...font(600, 14, colors.primaryColor1) }}>
              {t('forget_password.heading')}
            </Text>
            <Text
              numberOfLines={3}
              style={{ ...font(400, 14, colors.primaryColor1), textAlign: 'center' }}
            >
              {t('forget_password.message')}
            </Text>
          </View>
        </View>
      </ModalComponent>
    </>
  );
}
const styles = StyleSheet.create({
  modelComStyle: {
    backgroundColor: colors.whiteColor,
    paddingVertical: hp(20),
    paddingHorizontal: wp(36),
    alignItems: 'center',
    width: '95%',
    borderRadius: 12,
  },
  loginInterStyle: {
    ...font(600, 16, colors.primaryColor1),
  },
  keyboardAvoidContainer: { flex: 1, backgroundColor: colors.backgroundColor },
  headingContainer: { paddingHorizontal: wp(30) },
  headingText: {
    ...font(600, 28, colors.primaryColor1),
    marginVertical: 10,
  },
  topImage: {
    position: 'absolute',
    height: '100%',
    width: '100%',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    overflow: 'hidden',
  },
  Image: {
    height: '100%',
    width: '100%',
  },
  inputContainer: {
    marginBottom: hp(20),
    width: wp(328),
    justifyContent: 'center',
    marginTop: hp(20),
  },
  boxContainer: {
    marginBottom: 15,
  },
  logoCenter: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: hp(28),
  },
  logo: {
    width: wp(52),
    height: hp(45),
    aspectRatio: 1,
  },
  container: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    backgroundColor: colors.transparentColor,
  },
  buttonStyles: {
    backgroundColor: colors.mainColor,
    borderColor: colors.primaryColor1,
    borderRadius: 10,
    height: hp(45),
    width: wp(328),
    marginTop: hp(10),
  },
  textStyles: {
    ...font(400, 16, colors.primaryColor1),
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  cross: {
    width: wp(34),
    height: hp(34),
    justifyContent: 'flex-end',
  },
  rbSheetForgetContainer: {
    marginBottom: hp(20),
    width: wp(328),
    justifyContent: 'center',
    marginTop: hp(20),
    gap: hp(20),
  },
  backButtonStyle: {
    position: 'absolute',
    top: hp(55),
    left: wp(25),
  },
});
const customStyles = {
  wrapper: {
    backgroundColor: (93, 108, 112),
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
export default Login;
