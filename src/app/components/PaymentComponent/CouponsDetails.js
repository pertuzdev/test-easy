import { BackHandler, Keyboard, StyleSheet, Text, View } from 'react-native';
import React, { useState } from 'react';
import dayjs from 'dayjs';
import FormInput from '../input/FormInput';
import PrimaryButton from '../PrimaryButton';
import { hp, colors, font, commonStyles } from '../../utils';
import { getCoupon } from '../../services/ScreenAPI/PaymentAPI';
import { useDispatch, useSelector } from 'react-redux';
import { Formik } from 'formik';
import { couponsValidation } from '../../utils/validations/validationSchema';
import { setSelectedCoupon } from '../../redux/LoginSignup/LoginSignupSlice';
import { useFocusEffect } from '@react-navigation/native';
import { goBack } from '../../navigation/RouterServices';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';
import { COUPON_TRANSACTION_TYPE } from '../../utils/constants';
import { notify } from '../../utils/notifications';
import PropTypes from 'prop-types';
import { useTranslation } from 'react-i18next';

export default function CouponsDetails({
  type = COUPON_TRANSACTION_TYPE.MERCHANT,
}) {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const { token, selectCoupon } = useSelector((store) => store.loginSignupReducer);

  async function validateCouponData(coupon, expectedType) {
    if (coupon.status !== 'active') {
      throw new Error(t('coupon.active'));
    }

    if (dayjs().isAfter(dayjs(coupon.expired_at))) {
      throw new Error(t('coupon.expired'));
    }

    if (coupon.uses <= 0) {
      throw new Error(t('coupon.no_uses'));
    }

    if (coupon.transaction !== expectedType) {
      throw new Error(t('coupon.invalid_type'));
    }
  }

  async function getCouponsValue(values) {
    setLoading(true);
    try {
      const res = await getCoupon({ token, couponValue: values.couponValue });
      const couponData = res?.data?.data;

      await validateCouponData(couponData, type);

      dispatch(setSelectedCoupon({ data: couponData, couponValue: values.couponValue }));
      notify({
        title: 'Éxito',
        description: t('coupon.applied_success'),
        type: 'success',
      });
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.message || t('error.unexpected');
      dispatch(setSelectedCoupon(null));
      notify({
        title: t('error.title'),
        description: errorMessage,
        type: 'error',
      });
      firebase.crashlytics().log(`Error en getCouponsValue: ${error.message}`);
      firebase.crashlytics().recordError(error);
    } finally {
      setLoading(false);
    }
  }

  useFocusEffect(
    React.useCallback(() => {
      const onBackPress = () => {
        dispatch(setSelectedCoupon(null));
        goBack();
        return true;
      };

      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        onBackPress,
      );

      return () => backHandler.remove();
    }, [dispatch])
  );

  return (
    <View style={styles.container}>
      <View style={styles.detailsContainer}>
        <Text style={styles.titleText}>{t('discount_code')}</Text>
        <Formik
          enableReinitialize
          validationSchema={couponsValidation}
          initialValues={{
            couponValue: selectCoupon?.couponValue || '',
          }}
          onSubmit={(values) => {
            Keyboard.dismiss();
            getCouponsValue(values);
          }}
        >
          {({ handleChange, handleSubmit, touched, errors, values, handleBlur }) => (
            <>
              <FormInput
                placeholder="EASY50"
                error={errors.couponValue && touched.couponValue}
                autoCapitalize={'characters'}
                onBlur={handleBlur('couponValue')}
                value={values.couponValue}
                onChangeText={handleChange('couponValue')}
                errorMessage={errors.couponValue}
                color={colors.descriptionColor}
                errorBorder={
                  errors.couponValue && touched.couponValue && commonStyles.errorBoxBorderColor
                }
                edit={!selectCoupon?.couponValue}
              />
              <View style={{ width: '50%' }}>
                {selectCoupon?.couponValue ? (
                  <PrimaryButton
                    title={t('cancel')}
                    loading={loading}
                    buttonStyles={{
                      height: hp(40),
                      backgroundColor: '#DC4E4E',
                    }}
                    textStyles={{ ...font(400, 14, colors.whiteColor) }}
                    onPress={() => {
                      dispatch(setSelectedCoupon(null));
                    }}
                  />
                ) : (
                  <PrimaryButton
                    title={t('redeem')}
                    loading={loading}
                    buttonStyles={{ height: hp(40) }}
                    onPress={() => handleSubmit()}
                  />
                )}
              </View>
            </>
          )}
        </Formik>
      </View>
    </View>
  );
}

CouponsDetails.propTypes = {
  type: PropTypes.oneOf([
    COUPON_TRANSACTION_TYPE.PLAN,
    COUPON_TRANSACTION_TYPE.BENEFICIARY,
    COUPON_TRANSACTION_TYPE.MERCHANT,
    COUPON_TRANSACTION_TYPE.UPGRADE,
    COUPON_TRANSACTION_TYPE.APPOINTMENT,
  ]),
};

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
