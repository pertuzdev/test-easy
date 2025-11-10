import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Platform, FlatList } from 'react-native';
import { useTranslation } from 'react-i18next';

// utils
import { hp, wp, font, colors, pixel, dimens } from '../../utils';
// routes
import { navigate } from '../../navigation/RouterServices';
// assets
import { LoginScreen } from '../../../assets/image';
import { logo } from '../../../assets/icons';
// Components
import { PrimaryButton, RBsheetContainer } from '../../components';
import GoogleAuth from '../Auth/GoogleAuth';
import hmacSHA512 from 'crypto-js/hmac-sha512';
import Base64 from 'crypto-js/enc-base64';
import { notify } from '../../utils/notifications';
import AppleAuth from '../Auth/AppleAuth';
import FacebookAuth from '../Auth/FacebookAuth';
import { socialLogin } from '../../services/ScreenAPI/loginScreenAPI';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  setCredit,
  setSocialLoginData,
  setToken,
  setUserData,
} from '../../redux/LoginSignup/LoginSignupSlice';
import { useDispatch } from 'react-redux';
import countries from './countries';
import { RadioButton } from 'react-native-paper';
import showAlert from '../../components/ErrorPages/CommingSoom';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';

function WelcomeScreen() {
  const [loading, setLoading] = useState(false);
  const countryRef = useRef();
  const dispatch = useDispatch();
  const [nationality, setNationality] = useState(null);
  const { t } = useTranslation();
  function onSignUp() {
    navigate('WelcomeBanner');
  }
  function onLogin() {
    navigate('Login');
  }
  async function useCredentials(email, hashKey, _firstName = null, _lastName = null, type) {
    var password = Base64.stringify(hmacSHA512(email, hashKey));
    password = encodeURIComponent(password);
    if (!email) {
      notify({
        title: 'Error',
        description: 'Su cuenta no está conectada por correo electrónico',
        type: 'error',
      });
      return;
    }
    try {
      setLoading(true);
      const __firstName = _firstName || '';
      const __lastName = _lastName || '';

      socialLogin({
        email: email,
        password: password,
        first_name: __firstName,
        last_name: __lastName,
        social_login_type: type,
        nationality: nationality,
      })
        .then((res) => {
          setLoading(false);
          if (res.data?.access_token) {
            dispatch(setUserData(res?.data?.user));
            dispatch(setCredit(res?.data?.credits));
            setTimeout(() => {
              dispatch(setToken(res.data?.access_token));
            }, 300);
          }
        })
        .catch((error) => {
          dispatch(
            setSocialLoginData({
              email: email,
              password: password,
              first_name: __firstName,
              last_name: __lastName,
              social_login_type: type,
            })
          );
          navigate('WelcomeBanner');
          setLoading(false);
          firebase.crashlytics().log('WelcomeScreen socialLogin() error');
          firebase.crashlytics().recordError(error);
        });
    } catch (error) {
      setLoading(false);
      if (error?.message === 'Nombre y apellido no proporcionados') {
      } else {
        notify({
          title: 'Algo salió mal',
          description: 'Este correo electrónico ya está en uso',
          type: 'error',
        });
      }
      firebase.crashlytics().log('WelcomeScreen useCredentials() error');
      firebase.crashlytics().recordError(error);
    } finally {
      setLoading(false);
    }
  }
  async function handleNationality(value) {
    try {
      AsyncStorage.setItem('nationality', JSON.stringify(value));
    } catch (error) {
      console.error('store nationality error ', error);
      firebase.crashlytics().log('WelcomeScreen handleNationality() store nationality error');
      firebase.crashlytics().recordError(error);
    }
  }
  async function getNationality() {
    try {
      const res = await AsyncStorage.getItem('nationality');

      res ? null : countryRef.current.open();
      setNationality(JSON.parse(res));
    } catch (error) {
      console.error('store nationality error ', error);
      firebase.crashlytics().log('WelcomeScreen getNationality() store nationality error');
      firebase.crashlytics().recordError(error);
    }
  }
  useEffect(() => {
    getNationality();
  }, []);

  return (
    <View style={styles.center}>
      <View style={styles.topImage}>
        <Image source={LoginScreen} style={styles.Image} />
      </View>
      <View style={styles.container}>
        <Image source={logo} style={styles.logo} />
        <Text style={{ ...font(600, 28, colors.primaryColor1) }}>
          {t('welcome_screen.welcome_to_easyMD')}
        </Text>
        <Text
          style={{
            ...font(400, 14, colors.descriptionColor),
            marginTop: hp(10),
            textAlign: 'center',
          }}
        >
          {t('welcome_screen.start_taking_better_care')}
        </Text>
        <PrimaryButton
          title="Crea una cuenta"
          textStyles={styles.textStyles}
          buttonStyles={styles.buttonStyles}
          onPress={onSignUp}
        />
        <PrimaryButton
          title="Inicia sesión"
          textStyles={styles.textStyles2}
          buttonStyles={styles.buttonStyles2}
          onPress={onLogin}
        />

        <TouchableOpacity
          onPress={() => {
            navigate('TermsAndConditions');
          }}
          style={{ marginVertical: hp(40) }}
        >
          <Text style={{ ...font(400, 12, colors.descriptionColor), textAlign: 'center' }}>
            {t('welcome_screen.by_continuing_you_are_agreeing')}
            <Text style={styles.underline}>{t('welcome_screen.terms_and_conditions')}</Text>
            {t('welcome_screen.and_the')}
            <Text style={styles.underline}>{t('welcome_screen.privacy_policy')}</Text>
            {t('welcome_screen.by_easyMD')}
          </Text>
        </TouchableOpacity>
      </View>
      <RBsheetContainer rbsheetRef={countryRef} height={hp(390)} closeOnPressBack={false}>
        <View style={styles.selectCountryCountainer}>
          <Text style={styles.selectCountryHeading}>{t('welcome_screen.select_country')}</Text>
          <View style={styles.countryContainer}>
            <FlatList
              data={countries}
              showsVerticalScrollIndicator={false}
              renderItem={({ item }) => {
                return (
                  <TouchableOpacity
                    style={styles.selectCountryfieldContainer}
                    onPress={() => setNationality(item?.name)}
                  >
                    <View style={styles.selectCountryfieldContainer2}>
                      <Image source={item.flag} style={styles.flagImage} />
                      <Text style={styles.countryName}>{item.name}</Text>
                    </View>
                    <RadioButton.Android
                      status={nationality == item?.name ? 'checked' : 'unchecked'}
                      color={colors.primaryColor1}
                      onPress={() => setNationality(item?.name)}
                    />
                  </TouchableOpacity>
                );
              }}
            />
          </View>

          <PrimaryButton
            title={'Continuar'}
            onPress={() => {
              if (nationality) {
                handleNationality(nationality), countryRef.current.close();
              } else {
                showAlert(t('welcome_screen.select_nationality'), '');
              }
            }}
            textStyles={{ ...font(400, 16) }}
          />
        </View>
      </RBsheetContainer>
    </View>
  );
}
export default WelcomeScreen;

const styles = StyleSheet.create({
  authIconStyle: {
    width: pixel(40),
    height: pixel(40),
    marginHorizontal: 10,
    backgroundColor: colors.textInputColor,
    borderRadius: 40,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  center: {
    backgroundColor: '#fff',
    flex: 1,
  },
  container: {
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: wp(48),
    flex: 1,
  },
  buttonStyles: {
    backgroundColor: colors.mainColor,
    borderColor: colors.primaryColor1,
    borderRadius: 12,
    height: hp(50),
    width: '100%',
    marginTop: hp(20),
  },
  textStyles: {
    ...font(400, 16, '#003970'),
  },
  buttonStyles2: {
    borderColor: colors.secondaryColor2,
    backgroundColor: '#fff',
    height: hp(40),
    width: wp(182),
    marginTop: hp(16),
  },
  textStyles2: {
    ...font(400, 16, '#003970'),
  },
  social_login: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  underline: { ...font(400, 12, colors.descriptionColor), textDecorationLine: 'underline' },
  logoCenter: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: wp(56),
    height: hp(46),
    aspectRatio: 1,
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
  selectCountryCountainer: { height: hp(350), paddingTop: 20, paddingHorizontal: wp(16) },
  selectCountryHeading: {
    ...font(600, 16, colors.primaryColor1),
    textAlign: 'center',
    paddingTop: hp(10),
  },
  countryContainer: {
    height: hp(190),
    paddingHorizontal: pixel(20),
    paddingVertical: hp(10),
    marginBottom: hp(20),
  },
  selectCountryfieldContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  selectCountryfieldContainer2: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  flagImage: {
    width: pixel(33),
    height: pixel(33),
    marginBottom: 5,
    borderRadius: pixel(33),
    marginTop: 5,
  },
  countryName: { ...font(400, 14, colors.textColor) },
});
