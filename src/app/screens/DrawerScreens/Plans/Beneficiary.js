import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import CommonHeader from '../../../components/CommonHeader';
import { useTranslation } from 'react-i18next';
import { CalendarIcon, PrimaryButton, Switch } from '../../../components';
import { ScrollView } from 'react-native-gesture-handler';
import { colors, commonStyles, font, hp, pixel, wp } from '../../../utils';
import { Formik } from 'formik';
import FormInput from '../../../components/input/FormInput';
import {
  AdultBeneficiarySchema,
  YoungerBeneficiarySchema,
} from '../../../utils/validations/validationSchema';
import { navigate } from '../../../navigation/RouterServices';
import DatePicker from 'react-native-neat-date-picker';
import { MedicalDataDropDownInput } from '../../Profile/MedicalData';
import { useDispatch, useSelector } from 'react-redux';
import dayjs from 'dayjs';
import LoadingModal from '../../../components/Loders/LoadingModal';
import { CreateBeneficiary } from '../../../services/ScreenAPI/PlansAPI';
import { notify } from '../../../utils/notifications';
import { BeneficiaryLottie } from '../../../../assets';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';

export default function Beneficieries() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [pageState, setPageState] = useState(1);
  const [younger, setYounger] = useState(false);
  const { token } = useSelector((store) => store.loginSignupReducer);
  const [birthDate, setBirthDate] = useState('');
  const [birthDateError, setBirthDateError] = useState(false);

  const [gender, setGender] = useState(null);
  const [genderError, setGenderError] = useState(false);

  const [bloodGroup, setBG] = useState(null);
  const [bGError, setBGError] = useState(false);

  const GenderData = {
    male: t('personal.male'),
    female: t('personal.female'),
  };
  const bloodGroupData = ['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'];

  const handleBloodGroup = useCallback((selectedItem, index) => {
    setBG(selectedItem);
    setBGError(false);
  }, []);
  const handleGenderSelection = (selectedItem, index) => {
    setGender(selectedItem);
    setGenderError(false);
  };

  const [showDatePickerSingle, setShowDatePickerSingle] = useState(false);

  const onCancelSingle = () => {
    setShowDatePickerSingle(false);
  };

  const onConfirmSingle = (output) => {
    setBirthDate(dayjs(output.date).format('YYYY-MM-DD'));
    setBirthDateError(false);
    setShowDatePickerSingle(false);
  };

  async function createBeneficiary(value) {
    setLoading(true);
    try {
      younger
        ? await CreateBeneficiary({
            token,
            email: value?.email,
            younger: true,
            firstName: value?.younger_firstName,
            lastName: value?.younger_lastName,
            dob: birthDate,
            height: value?.height,
            weight: value?.weight,
            gender: gender,
            bloodGroup: bloodGroup,
          })
            .then((res) => {
              navigate('LottieContainer', { lottieFile: BeneficiaryLottie, navigateTo: 'Plans' });
            })
            .catch((err) => {
              firebase.crashlytics().log(`${younger} Beneficieries CreateBeneficiary() error`);
              firebase.crashlytics().recordError(err);
            })
        : await CreateBeneficiary({ token, email: value?.email, younger: false })
            .then((res) => {
              navigate('LottieContainer', { lottieFile: BeneficiaryLottie, navigateTo: 'Plans' });
            })
            .catch((err) => {
              firebase.crashlytics().log(`${younger} Beneficieries CreateBeneficiary() error`);
              firebase.crashlytics().recordError(err);
            });
    } catch (error) {
      firebase.crashlytics().log('Beneficieries CreateBeneficiary() root error');
      firebase.crashlytics().recordError(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    setBGError(false), setBirthDateError(false), setGenderError(false);
    setBirthDate('');
  }, [pageState]);

  return (
    <SafeAreaView style={styles.container}>
      <CommonHeader title={t('plan.new_beneficiary')} />
      <View style={{ paddingHorizontal: wp(17) }}>
        <Switch
          label1={t('plan.adult_alt')}
          label2={t('plan.younger_alt')}
          value={(val) => {
            if (val == 2) {
              setYounger(true);
              setPageState(2);
            } else {
              setYounger(false);
              setPageState(1);
            }
          }}
        />
      </View>
      <Text style={{ ...font(400, 14, colors.descriptionColor), alignSelf: 'center' }}>
        {t('plan.add_details_alt')}
      </Text>

      {pageState == 2 ? (
        <>
          <ScrollView showsVerticalScrollIndicator={false}>
            <Formik
              initialValues={{
                younger_firstName: '',
                younger_lastName: '',
                email: '',
                height: '',
                weight: '',
              }}
              validationSchema={YoungerBeneficiarySchema}
              onSubmit={(value, { resetForm }) => {
                createBeneficiary(value);
              }}
            >
              {({ handleChange, handleBlur, handleSubmit, touched, errors, values }) => (
                <View style={styles.formContainer}>
                  {/* First name */}
                  <FormInput
                    label={t('personal.name') + ' *'}
                    labelText={{ color: colors.primaryColor1 }}
                    placeholder={''}
                    value={values.younger_firstName}
                    error={errors.younger_firstName && touched.younger_firstName}
                    errorMessage={errors.younger_firstName}
                    onChangeText={handleChange('younger_firstName')}
                    color={colors.descriptionColor}
                    errorBorder={
                      errors.younger_firstName &&
                      touched.younger_firstName &&
                      commonStyles.errorBoxBorderColor
                    }
                  />
                  {/* Last name */}
                  <FormInput
                    label={t('personal.last_name') + ' *'}
                    labelText={{ color: colors.primaryColor1 }}
                    placeholder={''}
                    value={values.younger_lastName}
                    error={errors.younger_lastName && touched.younger_lastName}
                    // onBlur={handleBlur("younger_lastName")}
                    errorMessage={errors.younger_lastName}
                    onChangeText={handleChange('younger_lastName')}
                    color={colors.descriptionColor}
                    errorBorder={
                      errors.younger_lastName &&
                      touched.younger_lastName &&
                      commonStyles.errorBoxBorderColor
                    }
                  />
                  {/* Email */}
                  <FormInput
                    label={t('form.email') + ' *'}
                    placeholder={' '}
                    labelText={{ color: colors.primaryColor1 }}
                    value={values.email}
                    error={errors.email && touched.email}
                    errorMessage={errors.email}
                    // onBlur={handleBlur("email")}
                    onChangeText={handleChange('email')}
                    color={colors.descriptionColor}
                    errorBorder={errors.email && touched.email && commonStyles.errorBoxBorderColor}
                  />

                  {/* birthDate */}
                  <FormInput
                    label={t('personal.birth_date') + ' *'}
                    placeholder={'DD/MM/YYYY'}
                    labelText={{ color: colors.primaryColor1 }}
                    value={birthDate.toString()}
                    IconRight={CalendarIcon}
                    color={colors.descriptionColor}
                    errorBorder={birthDateError && commonStyles.errorBoxBorderColor}
                    edit={false}
                    onInputPress={() => setShowDatePickerSingle(true)}
                    RightIconPress={() => setShowDatePickerSingle(true)}
                  />
                  {birthDateError ? (
                    <Text style={{ ...font(400, 14, 'red'), marginTop: hp(-5) }}>
                      {t('plan.birth_date_required')}
                    </Text>
                  ) : null}

                  {/* Height */}
                  <FormInput
                    label={t('profile.Height(in meters)') + ' *'}
                    placeholder={'1.65'}
                    labelText={{ color: colors.primaryColor1 }}
                    keyboardType={'numeric'}
                    value={values.height}
                    maxLength={5}
                    error={errors.height && touched.height}
                    errorMessage={errors.height}
                    IconRight={() => (
                      <Text style={{ ...font(400, 14, colors.primaryColor1) }}>{t('beneficiary.mts')}</Text>
                    )}
                    onChangeText={handleChange('height')}
                    color={colors.descriptionColor}
                    errorBorder={
                      errors.height && touched.height && commonStyles.errorBoxBorderColor
                    }
                  />
                  {/* Weight */}
                  <FormInput
                    label={t('personal.weight') + ' *'}
                    placeholder={' '}
                    keyboardType={'numeric'}
                    labelText={{ color: colors.primaryColor1 }}
                    value={values.weight}
                    error={errors.weight && touched.weight}
                    errorMessage={errors.weight}
                    maxLength={5}
                    IconRight={() => (
                      <Text style={{ ...font(400, 14, colors.primaryColor1) }}>{t('beneficiary.pounds')}</Text>
                    )}
                    onChangeText={handleChange('weight')}
                    color={colors.descriptionColor}
                    errorBorder={
                      errors.weight && touched.weight && commonStyles.errorBoxBorderColor
                    }
                  />
                  {/* gender */}
                  <MedicalDataDropDownInput
                    label={t('personal.gender') + ' *'}
                    onSelect={handleGenderSelection}
                    data={Object.values(GenderData)}
                    error={genderError}
                  />
                  {genderError ? (
                    <Text style={{ ...font(400, 14, 'red'), marginTop: hp(-5) }}>
                      {t('plan.gender_required')}
                    </Text>
                  ) : null}
                  {/* BloodGroup */}
                  <MedicalDataDropDownInput
                    label={t('personal.blood_type_alt') + ' *'}
                    data={bloodGroupData}
                    onSelect={handleBloodGroup}
                    error={bGError}
                  />
                  {bGError ? (
                    <Text style={{ ...font(400, 14, 'red'), marginTop: hp(-5) }}>
                      {t('plan.blood_group_required')}
                    </Text>
                  ) : null}
                  <View style={styles.buttonContainer}>
                    <PrimaryButton
                      title={t('personal.following')}
                      textStyles={{ ...font(400, 16) }}
                      loading={loading}
                      onPress={() => {
                        if (birthDate === '') {
                          setBirthDateError(true);
                        }
                        if (gender == null) {
                          setGenderError(true);
                        }
                        if (bloodGroup == null) {
                          setBGError(true);
                        }
                        handleSubmit();
                      }}
                    />
                  </View>
                </View>
              )}
            </Formik>
          </ScrollView>
          <DatePicker
            isVisible={showDatePickerSingle}
            mode={'single'}
            initialDate={new Date()}
            maxDate={new Date()}
            onCancel={onCancelSingle}
            onConfirm={onConfirmSingle}
            language="es"
          />
        </>
      ) : (
        <AdultBeneficiary
          loading={loading}
          onSubmit={(value) => {
            createBeneficiary(value);
          }}
        />
      )}
      <LoadingModal visible={loading} />
    </SafeAreaView>
  );
}

export const AdultBeneficiary = ({ onSubmit, loading }) => {
  const { t } = useTranslation();

  return (
    <Formik
      enableReinitialize
      initialValues={{
        email: '',
      }}
      validationSchema={AdultBeneficiarySchema}
      onSubmit={onSubmit}
    >
      {({ handleChange, handleBlur, handleSubmit, touched, errors, values, resetForm }) => (
        <View style={styles.formContainer}>
          {/* Email */}
          <FormInput
            label={t('form.email') + ' *'}
            placeholder={''}
            value={values.email}
            error={errors.email && touched.email}
            onBlur={handleBlur('email')}
            errorMessage={errors.email}
            onChangeText={handleChange('email')}
            color={colors.descriptionColor}
            errorBorder={errors.email && touched.email && commonStyles.errorBoxBorderColor}
          />

          <View style={styles.buttonContainer}>
            <PrimaryButton
              title={t('personal.following')}
              textStyles={{ ...font(400, 16) }}
              onPress={() => handleSubmit()}
              loading={loading}
            />
          </View>
        </View>
      )}
    </Formik>
  );
};
const styles = StyleSheet.create({
  container: {
    gap: pixel(20),
    flex: 1,
    paddingTop: hp(40),
    gap: pixel(20),
    backgroundColor: colors.whiteColor,
    flex: 1,
  },
  formContainer: {
    flex: 1,
    paddingHorizontal: wp(37),
    gap: 10,
    justifyContent: 'space-between',
  },
  buttonContainer: { justifyContent: 'flex-end', marginBottom: hp(100) },
});
