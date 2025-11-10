import { View, SafeAreaView, Text } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import React, { useRef, useState } from 'react';

import { CommonHeader, FormInput, PrimaryButton, RBsheetContainer } from '../../../components';

import { colors, font, hp, pixel, wp } from '../../../utils';
import commonStyles from '../../../utils/commonStyles';

import { Formik } from 'formik';

import { AddAddress, DeleteAddress } from '../../../services/ScreenAPI/AddressAPI';
import { AddresssValidation } from '../../../utils/validations/validationSchema';
import { navigate } from '../../../navigation/RouterServices';
import { notify } from '../../../utils/notifications';
import { AddressesLottie } from '../../../../assets';
import { setDefaultAddress } from '../../../redux/LoginSignup/LoginSignupSlice';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';
import PropTypes from 'prop-types';

export default function NewAddressDetails({ route }) {
  const { fullAddress } = route.params;
  const { token, userData, defaultAddress } = useSelector((store) => store.loginSignupReducer);
  const [loading, setLoading] = useState(false);
  const deleteSheetRef = useRef();
  const dispatch = useDispatch();

  async function UpdateAddress(values) {
    setLoading(true);
    try {
      const address = {
        patientId: userData.id,
        id: fullAddress?.id,
        address: values?.address || ' ',
        reference: values?.locationReference || '',
        type: values?.nickname || 'Casa',
        houseNum: values.houseNum,
        city: values.municipality,
        state: values.department,
        zip: fullAddress?.zip || '',
        country: fullAddress.country,
        latitude: fullAddress.latitude,
        longitude: fullAddress.longitude,
        token,
      };
      const isDefault = {
        defaultAddress: true,
      };
      const fullRequest = !defaultAddress ? { ...address, ...isDefault } : address;

      await AddAddress(fullRequest)
        .then((res) => {
          if (res.status == 201) {
            if (!defaultAddress) {
              dispatch(setDefaultAddress(res.data));
            }
            navigate('LottieContainer', { lottieFile: AddressesLottie, navigateTo: 'Addresses' });
          }
          if (res.status == 200) {
            notify({ type: 'success', title: t('address.success_update_address') });
            navigate('Addresses');
          }
        })
        .catch((err) => {
          firebase.crashlytics().log('NewAddressDetails AddAddress() failed');
          firebase.crashlytics().recordError(err);
          notify({ type: 'error', title: t('address.error') });
        });
    } catch (error) {
      firebase.crashlytics().log('NewAddressDetails AddAddress() root failed');
      firebase.crashlytics().recordError(error);
    } finally {
      setLoading(false);
    }
  }
  // delete the address
  async function handleDeleteAddress(value) {
    setLoading(true);
    try {
      await DeleteAddress({ id: fullAddress?.id, token });
      notify({ type: 'success', title: t('address.delete_address_success') });
      navigate('Addresses');
    } catch (error) {
      firebase.crashlytics().log('NewAddressDetails handleDeleteAddress() failed');
      firebase.crashlytics().recordError(error);
    } finally {
      setLoading(false);
      deleteSheetRef.current.close();
    }
  }

  const { t } = useTranslation();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.whiteColor, paddingTop: hp(40) }}>
      <CommonHeader title={t('address.address_details')} />

      <KeyboardAwareScrollView
        contentContainerStyle={{
          paddingHorizontal: wp(16),
        }}
        showsVerticalScrollIndicator={false}
      >
        <Formik
          enableReinitialize
          validationSchema={AddresssValidation}
          initialValues={{
            address: fullAddress?.address,
            nickname: fullAddress?.type,
            locationReference: fullAddress?.reference,
            houseNum: fullAddress?.houseNum,
            municipality: fullAddress?.city,
            department: fullAddress?.state,
          }}
          onSubmit={(values) => UpdateAddress(values)}
        >
          {({ handleChange, values, touched, handleSubmit, errors }) => (
            <View
              style={{
                gap: hp(16),
                paddingHorizontal: wp(20),
                marginTop: hp(24),
              }}
            >
              <FormInput
                label={t('address.address') + ' *'}
                placeholder={''}
                value={values.address}
                error={errors.address && touched.address}
                errorMessage={errors.address}
                onChangeText={handleChange('address')}
                color={colors.descriptionColor}
                errorBorder={errors.address && touched.address && commonStyles.errorBoxBorderColor}
              />
              <FormInput
                label={t('address.nickname')}
                placeholder={t('address.nickname_placeholder')}
                value={values.nickname}
                error={errors.nickname}
                errorMessage={errors.nickname}
                onChangeText={handleChange('nickname')}
                color={colors.descriptionColor}
                errorBorder={
                  errors.nickname && touched.nickname && commonStyles.errorBoxBorderColor
                }
              />
              <FormInput
                label={t('address.locationReference')}
                placeholder={t('address.locationReference_placeholder')}
                value={values.locationReference}
                error={errors.locationReference}
                errorMessage={errors.locationReference}
                onChangeText={handleChange('locationReference')}
                color={colors.descriptionColor}
                errorBorder={
                  errors.locationReference &&
                  touched.locationReference &&
                  commonStyles.errorBoxBorderColor
                }
              />
              <FormInput
                label={t('address.houseNum') + ' *'}
                placeholder={''}
                value={values.houseNum}
                error={errors.houseNum && touched.houseNum}
                errorMessage={errors.houseNum}
                onChangeText={handleChange('houseNum')}
                color={colors.descriptionColor}
                errorBorder={
                  errors.houseNum && touched.houseNum && commonStyles.errorBoxBorderColor
                }
              />

              <FormInput
                label={t('address.municipality') + ' *'}
                placeholder={''}
                value={values.municipality}
                error={errors.municipality && touched.municipality}
                errorMessage={errors.municipality}
                onChangeText={handleChange('municipality')}
                color={colors.descriptionColor}
                errorBorder={
                  errors.municipality && touched.municipality && commonStyles.errorBoxBorderColor
                }
              />
              <FormInput
                label={t('address.department') + ' *'}
                placeholder={''}
                value={values.department}
                error={errors.department && touched.department}
                errorMessage={errors.department}
                onChangeText={handleChange('department')}
                color={colors.descriptionColor}
                errorBorder={
                  errors.department && touched.department && commonStyles.errorBoxBorderColor
                }
              />
              <View style={{ marginVertical: hp(50), gap: pixel(20), marginBottom: 100 }}>
                <PrimaryButton
                  loading={loading}
                  title={'Guardar'}
                  textStyles={{ ...font(400, 16) }}
                  onPress={() => handleSubmit()}
                />
                {fullAddress?.id ? (
                  <PrimaryButton
                    // To do
                    title={t('Eliminar esta dirección')}
                    buttonStyles={{
                      backgroundColor: colors.labColor,
                    }}
                    textStyles={{ ...font(400, 16, colors.whiteColor) }}
                    onPress={() => deleteSheetRef.current.open()}
                  />
                ) : null}
              </View>
            </View>
          )}
        </Formik>

        <RBsheetContainer rbsheetRef={deleteSheetRef} height={300} closeOnPressMask={false}>
          <View style={{ alignItems: 'center', gap: 20, padding: hp(30) }}>
            <Text
              style={{
                ...font(600, 16, colors.primaryColor1),
                width: '80%',
                textAlign: 'center',
              }}
            >
              {t('address.delete_address')}
            </Text>
            <PrimaryButton
              title={t('primary_Button.eliminate')}
              buttonStyles={{ backgroundColor: colors.cancelColor }}
              textStyles={{ ...font(400, 16, colors.whiteColor) }}
              onPress={() => {
                if (fullAddress?.isDefault) {
                  dispatch(setDefaultAddress(null));
                }
                handleDeleteAddress();
              }}
              loading={loading}
              loadingColor={colors.whiteColor}
            />
            <PrimaryButton
              title={t('primary_Button.cancel')}
              buttonStyles={{
                backgroundColor: colors.whiteColor,
                borderWidth: 1,
                borderColor: colors.primaryColor1,
              }}
              textStyles={{ ...font(400, 16, colors.primaryColor1) }}
              onPress={() => deleteSheetRef.current.close()}
            />
          </View>
        </RBsheetContainer>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
}

NewAddressDetails.propTypes = {
  route: PropTypes.shape({
    params: PropTypes.shape({
      fullAddress: PropTypes.object.isRequired,
    }).isRequired,
  }).isRequired,
};
