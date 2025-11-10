import { Image, ImageBackground, StyleSheet, Text, View } from 'react-native';
import React, { useState } from 'react';
import { CancelPlan, RateBackground } from '../../../../../assets/image';
import { CloseIconCircle, PrimaryButton } from '../../../../components';
import { colors, hp, wp, pixel, font } from '../../../../utils';
import { navigate, resetRoot } from '../../../../navigation/RouterServices';
import { useDispatch, useSelector } from 'react-redux';
import { setCancelPlanDetails } from '../../../../redux/plans/PlanSlice';
import { cancelPlan } from '../../../../services/ScreenAPI/PlansAPI';
import { setUserData } from '../../../../redux/LoginSignup/LoginSignupSlice';
import { GetPersonalInfo } from '../../../../services/ScreenAPI/PersonalInfoAPI';
import { useTranslation } from 'react-i18next';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';

function CancelPageFinal() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState();
  const { token, userData } = useSelector((store) => store.loginSignupReducer);
  const { cancelPlanDetails } = useSelector((store) => store.PlanReducer);

  async function handleCancelPlan() {
    setLoading(true);
    try {
      await cancelPlan({
        token,
        planId: userData?.active_plan?.id,
        reason: cancelPlanDetails?.reason,
        would_subscribe_again: cancelPlanDetails?.would_subscribe_again,
        would_subscribe_again_reason: cancelPlanDetails?.would_subscribe_again_reason,
      });
      GetInfo();
      setTimeout(() => {
        resetRoot('DrawerLoged');
        navigate('Plans');
      }, 100);
      dispatch(setCancelPlanDetails(null));
    } catch (error) {
      firebase.crashlytics().log('cancel plan error');
      firebase.crashlytics().recordError(error);
    } finally {
      setLoading(false);
    }
  }
  async function GetInfo() {
    try {
      const response = await GetPersonalInfo({ token });
      dispatch(setUserData(response?.data?.user));
    } catch (error) {
      firebase.crashlytics().log('get data failed Home');
      firebase.crashlytics().recordError(error);
    }
  }

  return (
    <View style={styles.container}>
      <ImageBackground source={RateBackground} style={{ alignItems: 'center' }} resizeMode="cover">
        <View style={styles.innerContainer}>
          <View style={styles.iconStyle}>
            <CloseIconCircle
              containerStyle={{ backgroundColor: colors.boxColor, height: 30, width: 30 }}
              onPress={() => {
                dispatch(setCancelPlanDetails(null));
                setTimeout(() => {
                  resetRoot('DrawerLoged');
                  navigate('Plans');
                }, 100);
              }}
            />
          </View>
          <View style={{ padding: pixel(40) }}>
            <Text style={{ ...font(600, 20, colors.primaryColor1), textAlign: 'center' }}>
              Muchas gracias
            </Text>
          </View>
          <Image
            source={CancelPlan}
            style={{ height: hp(276), width: wp(276), alignSelf: 'center' }}
          />
          <Text style={{ ...font(600, 16, colors.primaryColor1), textAlign: 'center' }}>
            {t('cancel_page_final.feedback_thank_you')}
          </Text>

          <View style={{ alignItems: 'center', paddingTop: hp(100) }}>
            <PrimaryButton
              title={'Finalizar'}
              buttonStyles={[styles.buttonStyles]}
              textStyles={styles.textStyles}
              onPress={() => handleCancelPlan()}
              loading={loading}
            />
          </View>
        </View>
      </ImageBackground>
    </View>
  );
}

export default CancelPageFinal;

const styles = StyleSheet.create({
  buttonStyles: {
    backgroundColor: colors.mainColor,
    borderColor: colors.mainColor,
    borderWidth: 0.5,
    borderRadius: 10,
    height: hp(45),
    width: wp(328),
  },
  textStyles: {
    ...font(400, 16, colors.primaryColor1),
  },
  inputContainer: {
    marginBottom: hp(10),
    width: wp(328),
    justifyContent: 'center',
    marginTop: hp(55),
  },
  boxContainer: {
    marginBottom: 15,
    alignItems: 'center',
  },
  container: {
    flex: 1,
    backgroundColor: colors.backgroundColor,
    alignItems: 'center',
    paddingTop: hp(40),
  },
  iconStyle: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'flex-end',
    marginRight: 30,
    marginTop: 20,
  },
  searchIcon: {
    width: wp(160),
    height: hp(130),
    resizeMode: 'contain',
  },
  innerContainer: {
    paddingBottom: 70,
    paddingHorizontal: wp(20),
    gap: 5,
  },
  titleTextStyle: {
    marginTop: 15,
    marginBottom: 20,
    textAlign: 'center',
    ...font(600, 20, colors.primaryColor1),
  },
  titleTextStyle2: {
    marginTop: 25,
    marginBottom: 15,
    ...font(600, 16, colors.primaryColor1),
  },
  likeUnlikeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginBottom: 30,
    gap: 20,
  },
});
