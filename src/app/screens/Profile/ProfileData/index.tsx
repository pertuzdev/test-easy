import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Image,
  View,
  ActivityIndicator,
  TouchableOpacity,
  Text,
  Keyboard,
  Platform,
  Linking,
  ScrollView,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import ImagePicker from 'react-native-image-crop-picker';
import DatePicker, { SingleOutput } from 'react-native-neat-date-picker';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
// Components
import CommonHeader from '../../../components/CommonHeader';
import FormInput from '../../../components/input/FormInput';
import { CameraCircle, CloseIconCircle } from '../../../components/CommonUseIcon';
import { CalendarIcon, GenericIcon, PrimaryButton } from '../../../components';
// Assets
import { PencilEdit } from '../../../../assets/icons';
import { CheckEmail, ErrorItem } from '../../../../assets/image';
// redux
import { useDispatch, useSelector } from 'react-redux';
// utils
import { ProfileSchema, changePasswordSchema } from '../../../utils/validations/validationSchema';
import { colors, hp, font, pixel, stringifyError } from '../../../utils';
import commonStyles from '../../../utils/commonStyles';

import { Formik } from 'formik';
import {
  ChangeAvatar,
  GetPersonalInfo,
  PersonalInfo,
  changePassword,
} from '../../../services/ScreenAPI/PersonalInfoAPI';
import { setCredit, setLogout, setUserData } from '../../../redux/LoginSignup/LoginSignupSlice';
import dayjs from 'dayjs';
import ModalComponent from '../../../components/GenericModal/ModalComponent';
import RBSheet from 'react-native-raw-bottom-sheet';
import { notify } from '../../../utils/notifications';
import { MedicalDataDropDownInput } from '../MedicalData';
import { PERMISSIONS, check, request } from 'react-native-permissions';
import { customStyles, styles } from './ProfileData.style';

import crashlytics from '@react-native-firebase/crashlytics';

export default function ProfileData() {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const refRBSheet = useRef<RBSheet>(null);
  const { token, userData } = useSelector((store) => store.loginSignupReducer);
  const [avatarLoading, setAvatarLoading] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isNewPasswordVisible, setIsNewPasswordVisible] = useState(false);
  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] = useState(false);
  const [showDatePickerSingle, setShowDatePickerSingle] = useState(false);
  const [loading, setLoading] = useState(true);
  const [birthDate, setBirthDate] = useState(userData?.date_of_birth);
  const [identity, setIdentity] = useState(userData?.type_of_identification);

  const getIdLabel = () => {
    if (userData.nationality === 'El Salvador') {
      return t('profile.id_dui');
    } else {
      return t('profile.id');
    }
  };

  const getIdPlaceholder = () => {
    if (userData.nationality === 'El Salvador') {
      return '00200033-1';
    } else {
      return '001 000000 0020W';
    }
  };

  const identificationData = {
    passport: t('profile.passport'),
    id: getIdLabel(),
  };

  const handleGenderSelection = (selectedItem: string) => {
    setIdentity(selectedItem);
  };

  const onCancelSingle = () => {
    setShowDatePickerSingle(false);
  };

  const onConfirmSingle = (output: { date: string }) => {
    setBirthDate(dayjs(output.date).format('YYYY-MM-DD'));
    setShowDatePickerSingle(false);
  };

  const onConfirmSingleDate = (output: SingleOutput) => {
    setBirthDate(dayjs(output.date).format('YYYY-MM-DD'));
    setShowDatePickerSingle(false);
  };

  // get the personal info
  async function GetInfo() {
    setAvatarLoading(true);
    try {
      const response = await GetPersonalInfo({ token });
      await Promise.all([
        dispatch(setUserData(response?.data?.user)),
        dispatch(setCredit(response?.data?.credits)),
      ]);
    } catch (error) {
      crashlytics().log('ProfileData GetInfo() get data failed ProfileData');
      crashlytics().recordError(stringifyError(error));
    } finally {
      setAvatarLoading(false);
    }
  }

  async function onChangePassword(
    values: {
      currentPassword: string,
      newPassword: string,
      confirmPassword: string
    },
  ) {
    setLoading(true);
    try {
      await changePassword({
        token,
        currentPassword: values.currentPassword,
        password: values.newPassword,
        confirmPassword: values.confirmPassword,
      });
      refRBSheet.current && refRBSheet.current.close();
      setIsModalVisible(true);
    } catch (error) {
      crashlytics().log('ProfileData onChangePassword() error');
      crashlytics().recordError(stringifyError(error));
      notify({ type: 'error', title: t('errors.something_went_wrong') });
    } finally {
      setLoading(false);
    }
  }

  async function updateData(
    values: {
      firstName: string,
      lastName: string,
      phoneNumber: string,
      identifyCode: string,
    }
  ) {
    setLoading(true);

    try {
      let dataPayload = {
        firstName: values.firstName ? values.firstName.trim() : '',
        lastName: values.lastName ? values.lastName.trim() : '',
        phoneNum: values.phoneNumber ? values.phoneNumber.trim() : '',
        identification: identity || '',
        identity_code: values.identifyCode ? values.identifyCode.trim() : '',
        token,
        birthDate: null,
      };
      if (birthDate !== null || birthDate !== '') {
        dataPayload.birthDate = birthDate;
      }
      await PersonalInfo(dataPayload)
        .then(() => {
          notify({ type: 'success', title: t('profile.update_success') });
        })
        .catch((err) => {
          crashlytics().log('ProfileData PersonalInfo() api error');
          crashlytics().recordError(err);
        });
    } catch (error) {
      crashlytics().log('ProfileData updateData() update data failed');
      crashlytics().recordError(stringifyError(error));
    } finally {
      setLoading(false);
      GetInfo();
    }
  }

  // Change the user avatar
  const handleUpdateAvatar = async () => {
    if (Platform.OS === 'android') {
      await request(PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE);
      await check(PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE);
    } else {
      await request(PERMISSIONS.IOS.PHOTO_LIBRARY);
      await check(PERMISSIONS.IOS.PHOTO_LIBRARY);
    }
    let access = false;

    ImagePicker.openPicker({
      width: 180,
      height: 150,
      cropping: true,
      freeStyleCropEnabled: true,
    })
      .then((res) => {
        access = true;
        if (res?.path) {
          ChangeAvatar({
            token,
            image: Platform.OS === 'android' ? res?.path : res?.path.replace('file://', '').trim(),
            type: res.mime,
            name: res?.path.split('/').pop(),
          })
            .then((ApiResponse) => console.log('Api Response', ApiResponse))
            .catch((err) => {
              crashlytics().log('ProfileData ChangeAvatar() api response error');
              crashlytics().recordError(err);
            })
            .finally(GetInfo);
        }
      })
      .catch((err) => {
        if (err.message === 'User did not grant library permission.') {
          access = false;
        } else {
          access = true;
        }
        crashlytics().log('ProfileData ImagePicker.openPicker() User did not grant library permission.');
        crashlytics().recordError(err);
      })
      .finally(() => {
        if (!access) {
          Linking.openSettings();
        }
      });
  };

  useEffect(() => {
    const GetUserInfo = async () => {
      setAvatarLoading(true);
      try {
        const response = await GetPersonalInfo({ token });
        await Promise.all([
          dispatch(setUserData(response?.data?.user)),
          dispatch(setCredit(response?.data?.credits)),
        ]);
      } catch (error) {
        crashlytics().log('ProfileData GetInfo() get data failed ProfileData');
        crashlytics().recordError(stringifyError(error));
      } finally {
        setAvatarLoading(false);
        setLoading(false);
      }
    };

    if (token) {
      GetUserInfo();
    }
  }, [token, dispatch]);

  const renderIconRightNewPass = useCallback(() => (
    <GenericIcon
      name={isNewPasswordVisible ? 'eye-outline' : 'eye-off-outline'}
      isMaterialCommunityIcons
      style={{ fontSize: pixel(24), color: colors.descriptionColor }}
    />
  ), [isNewPasswordVisible]);

  const renderIconRightConfirmPass = useCallback(() => (
    <GenericIcon
      name={isConfirmPasswordVisible ? 'eye-outline' : 'eye-off-outline'}
      isMaterialCommunityIcons
      style={{ fontSize: pixel(24), color: colors.descriptionColor }}
    />
  ), [isConfirmPasswordVisible]);

  return (
    <>
      <View style={styles.container}>
        <CommonHeader
          title={t('profile.profile_data')} />
        <KeyboardAwareScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.imageContainer}>
            <View style={styles.profileImageContainer}>
              {avatarLoading ? (
                <ActivityIndicator size={'large'} color={colors.mainColor} />
              ) : (
                <Image
                  source={userData?.avatar ? { uri: userData.avatar } : ErrorItem}
                  style={styles.image}
                />
              )}
              <TouchableOpacity
                style={styles.updateAvatarContainer}
                onPress={handleUpdateAvatar}
                accessibilityLabel={t('profile.update_date')}
                accessibilityRole="button">
                <CameraCircle
                  height={18}
                  width={18}
                  containerStyle={styles.cameraIconStyle}
                  onPress={handleUpdateAvatar}
                />
              </TouchableOpacity>
            </View>
            <View style={styles.btnContainer}>
              <PrimaryButton
                title={t('primary_Button.change_password')}
                buttonStyles={{
                  borderColor: colors.primaryColor1,
                  height: hp(40),
                }}
                onPress={() => refRBSheet.current?.open()}
                textStyles={{ ...font(600, 12) }}
              />
            </View>
          </View>

          <View style={styles.mainContainer}>
            <Formik
              enableReinitialize
              initialValues={{
                firstName: userData?.first_name,
                lastName: userData?.last_name,
                email: userData?.email,
                phoneNumber: userData?.phone_number,
                identifyCode: userData?.identification_code,
                birthDate: '2000-01-01',
              }}
              validationSchema={ProfileSchema}
              onSubmit={(values) => {
                updateData(values);
              }}
            >
              {({ handleChange, handleSubmit, touched, errors, values }) => (
                <>
                  {/* First name */}
                  <FormInput
                    label={t('personal.name')}
                    placeholder={'Emma Marie'}
                    labelText={{ color: colors.primaryColor1 }}
                    value={values.firstName}
                    error={errors.firstName}
                    errorMessage={errors.firstName}
                    IconRight={PencilEdit}
                    onChangeText={handleChange('firstName')}
                    color={colors.descriptionColor}
                    errorBorder={
                      errors.firstName && touched.firstName && commonStyles.errorBoxBorderColor
                    }
                    autoFocusOnTapIcon
                  />

                  {/* Last name */}
                  <FormInput
                    label={t('personal.last_name') + 's'}
                    placeholder={'Coleman'}
                    labelText={{ color: colors.primaryColor1 }}
                    value={values.lastName}
                    error={errors.lastName}
                    errorMessage={errors.lastName}
                    IconRight={PencilEdit}
                    onChangeText={handleChange('lastName')}
                    color={colors.descriptionColor}
                    errorBorder={
                      errors.lastName && touched.lastName && commonStyles.errorBoxBorderColor
                    }
                    autoFocusOnTapIcon
                  />

                  {/* Email */}
                  <FormInput
                    label={t('form.email')}
                    placeholder={'emm.co@hotmail.com'}
                    labelText={{ color: colors.primaryColor1 }}
                    value={values.email}
                    error={errors.email}
                    errorMessage={errors.email}
                    IconRight={PencilEdit}
                    onChangeText={handleChange('email')}
                    color={colors.descriptionColor}
                    errorBorder={errors.email && touched.email && commonStyles.errorBoxBorderColor}
                    RightIconPress={() => {
                      notify({
                        title: t('errors.information'),
                        description: t('errors.email_is_not_editable'),
                        type: 'info',
                      });
                    }}
                    blurOnFocus={true}
                    onFocus={() => {
                      notify({
                        title: t('errors.information'),
                        description: t('errors.email_is_not_editable'),
                        type: 'info',
                      });
                    }}
                  />

                  {/* phoneNum */}
                  <FormInput
                    label={t('form.cell_phone')}
                    placeholder={'8888-8888'}
                    labelText={{ color: colors.primaryColor1 }}
                    value={values.phoneNumber}
                    error={errors.phoneNumber}
                    errorMessage={errors.phoneNumber}
                    IconRight={PencilEdit}
                    onChangeText={handleChange('phoneNumber')}
                    color={colors.descriptionColor}
                    errorBorder={
                      errors.phoneNumber && touched.phoneNumber && commonStyles.errorBoxBorderColor
                    }
                    autoFocusOnTapIcon
                  />

                  {/* birthDate */}
                  <FormInput
                    label={t('personal.birth_date')}
                    placeholder={'DD/MM/YYYY'}
                    labelText={{ color: colors.primaryColor1 }}
                    value={dayjs(birthDate).format('YYYY-MM-DD')}
                    error={errors.birthDate}
                    errorMessage={errors.birthDate}
                    IconRight={CalendarIcon}
                    onChangeText={onConfirmSingle}
                    color={colors.descriptionColor}
                    errorBorder={
                      errors.birthDate && touched.birthDate && commonStyles.errorBoxBorderColor
                    }
                    blurOnFocus={true}
                    autoFocus={false}
                    onFocus={() => setShowDatePickerSingle(true)}
                    onInputPress={() => setShowDatePickerSingle(true)}
                    RightIconPress={() => setShowDatePickerSingle(true)}
                  />

                  {/* identification Mark */}
                  <MedicalDataDropDownInput
                    label={t('profile.identification')}
                    onSelect={handleGenderSelection}
                    data={Object.values(identificationData)}
                    placeholder={userData?.type_of_identification || ' '}
                  />
                  {/* identify code */}
                  <FormInput
                    label={t('profile.identifyCode')}
                    placeholder={getIdPlaceholder()}
                    labelText={{ color: colors.primaryColor1 }}
                    value={values.identifyCode}
                    error={errors.identifyCode}
                    errorMessage={errors.identifyCode}
                    IconRight={PencilEdit}
                    onChangeText={handleChange('identifyCode')}
                    color={colors.descriptionColor}
                    errorBorder={
                      errors.identifyCode &&
                      touched.identifyCode &&
                      commonStyles.errorBoxBorderColor
                    }
                    autoFocusOnTapIcon
                  />

                  <PrimaryButton
                    title={t('primary_Button.save_changes')}
                    loading={loading}
                    onPress={() => handleSubmit()}
                    textStyles={styles.buttonTextStyles}
                  />
                </>
              )}
            </Formik>
          </View>
        </KeyboardAwareScrollView>
      </View>
      <RBSheet
        ref={refRBSheet}
        height={hp(500)}
        closeOnPressMask={false}
        customStyles={customStyles}
      >
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.scrollContainer}>
            <Text
              style={styles.centeredText}
            >
              {t('Login.enter_email')}
            </Text>
            <Formik
              validationSchema={changePasswordSchema}
              initialValues={{
                currentPassword: '',
                newPassword: '',
                confirmPassword: '',
              }}
              onSubmit={(values) => {
                Keyboard.dismiss();
                onChangePassword(values);
              }}
            >
              {({ handleChange, handleSubmit, touched, errors, values, handleBlur }) => (
                <View style={styles.rbSheetForgetContainer}>
                  <FormInput
                    label={t('changePassword.current') + ' *'}
                    placeholder=""
                    error={errors.currentPassword && touched.currentPassword}
                    onBlur={handleBlur('currentPassword')}
                    value={values.currentPassword}
                    onChangeText={handleChange('currentPassword')}
                    errorMessage={errors.currentPassword}
                    color={colors.secondaryColor2}
                    errorBorder={
                      errors.currentPassword &&
                      touched.currentPassword &&
                      commonStyles.errorBoxBorderColor
                    }
                  />
                  <FormInput
                    label={t('changePassword.new') + ' *'}
                    placeholder=""
                    error={errors.newPassword && touched.newPassword}
                    onBlur={handleBlur('newPassword')}
                    value={values.newPassword}
                    onChangeText={handleChange('newPassword')}
                    errorMessage={errors.newPassword}
                    color={colors.secondaryColor2}
                    errorBorder={
                      errors.newPassword && touched.newPassword && commonStyles.errorBoxBorderColor
                    }
                    IconRight={renderIconRightNewPass}
                    secureTextEntry={!isNewPasswordVisible}
                    RightIconPress={() => setIsNewPasswordVisible(!isNewPasswordVisible)}
                  />
                  <FormInput
                    label={t('changePassword.confirm') + ' *'}
                    placeholder=""
                    error={errors.confirmPassword && touched.confirmPassword}
                    value={values.confirmPassword}
                    onBlur={handleBlur('confirmPassword')}
                    onChangeText={handleChange('confirmPassword')}
                    errorMessage={errors.confirmPassword}
                    color={colors.secondaryColor2}
                    errorBorder={
                      errors.confirmPassword &&
                      touched.confirmPassword &&
                      commonStyles.errorBoxBorderColor
                    }
                    IconRight={renderIconRightConfirmPass}
                    secureTextEntry={!isConfirmPasswordVisible}
                    RightIconPress={() => setIsConfirmPasswordVisible(!isConfirmPasswordVisible)}
                  />
                  <PrimaryButton
                    title={t('Login.reset_password')}
                    textStyles={{ ...font(400, 16, colors.primaryColor1) }}
                    // loading={loading}
                    loadingColor={colors.whiteColor}
                    onPress={() => handleSubmit()}
                  />
                  <PrimaryButton
                    title={t('primary_Button.cancel')}
                    buttonStyles={{
                      backgroundColor: colors.whiteColor,
                    }}
                    textStyles={{ ...font(400, 16, colors.primaryColor1) }}
                    onPress={() => refRBSheet.current && refRBSheet.current.close()}
                  />
                </View>
              )}
            </Formik>
          </View>
        </ScrollView>
      </RBSheet>
      <ModalComponent isVisible={isModalVisible}>
        <View style={styles.modalContainer}>
          <CloseIconCircle
            iconSize={24}
            containerStyle={styles.closeIconContainer}
            onPress={() => {
              setIsModalVisible(false);
              dispatch(setLogout(null));
            }}
          />
          <Image
            source={CheckEmail}
            style={styles.checkEmailImage} />
          <Text style={styles.textPassChange}>
            {t('changePassword.heading')}
          </Text>
          <Text
            numberOfLines={3}
            style={styles.centeredLinkText}
          >
            {t('changePassword.message')}
          </Text>
        </View>
      </ModalComponent>
      <DatePicker
        isVisible={showDatePickerSingle}
        mode={'single'}
        initialDate={new Date(birthDate)}
        maxDate={new Date()}
        onCancel={onCancelSingle}
        onConfirm={onConfirmSingleDate}
        language="es"
      />
    </>
  );
}
