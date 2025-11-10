import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  FlatList,
  SafeAreaView,
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useTranslation } from 'react-i18next';
// Utils
import { hp, wp, font, colors } from '../../../utils';

// Components
import { PrimaryButton, Switch, FormInput, CommonHeader } from '../../../components';

import { Formik } from 'formik';
// router
import { navigate } from '../../../navigation/RouterServices';
// assets
import { logo, FrameIcon } from '../../../../assets/icons';
import commonStyles from '../../../utils/commonStyles';
//api
import { UpdateMedicalInfo } from '../../../services/ScreenAPI/Register';
// redux
import { useSelector } from 'react-redux';
import { accountProfileSchema } from '../../../utils/validations/validationSchema';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';

function AccountProfile() {
  const { t } = useTranslation();
  const ScrollRef = useRef();
  const [loading, setLoading] = useState();
  const { registerToken } = useSelector((store) => store.loginSignupReducer);
  const [bloodGroup, setBG] = useState('O+');
  const [gender, setGender] = useState('Femenino');

  const bloodGroupData = [
    { id: 0, label: 'O+' },
    { id: 1, label: 'O-' },
    { id: 2, label: 'A+' },
    { id: 3, label: 'A-' },
    { id: 4, label: 'B+' },
    { id: 5, label: 'B-' },
    { id: 6, label: 'AB+' },
  ];

  async function UpdateMedicalRecord(value, resetForm) {
    setLoading(true);
    try {
      const response = await UpdateMedicalInfo({
        gender,
        bloodGroup,
        token: registerToken,
        weight: value.weight,
        height: value.height,
      });
      if (response.status === 204) {
        navigate('MedicalHistory');
      }
      resetForm();
    } catch (error) {
      firebase.crashlytics().log('medical information error ');
      firebase.crashlytics().recordError(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.backgroundColor, paddingTop: hp(40) }}>
      <CommonHeader />
      <KeyboardAwareScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        extraScrollHeight={hp(2)}
      >
        <View style={styles.logoCenter}>
          <Image source={logo} style={styles.logo} />
          <Text style={{ ...font(600, 20), marginVertical: 10 }}>
            {t('profile.complete_your_medical_record')}
          </Text>
        </View>
        <Formik
          initialValues={{
            height: '',
            weight: '',
          }}
          validationSchema={accountProfileSchema}
          onSubmit={(values, { resetForm }) => {
            UpdateMedicalRecord(values, resetForm);
            // navigate("MedicalHistory");
          }}
        >
          {({ handleChange, handleSubmit, touched, errors, values }) => (
            <View style={styles.inputContainer}>
              <View style={{ gap: hp(8) }}>
                <Text style={{ ...font(400, 14, colors.descriptionColor) }}>
                  {t('personal.sex') + ' *'}
                </Text>
                <Switch
                  label1={t('personal.female')}
                  label2={t('personal.male')}
                  value={(value) => {
                    if (value === 1) {
                      setGender('Femenino');
                    } else {
                      setGender('Masculino');
                    }
                    handleChange('gender');
                  }}
                />
              </View>

              <FormInput
                label={t('personal.height')}
                placeholder=""
                value={values.height}
                keyboardType={'numeric'}
                onChangeText={handleChange('height')}
                error={errors.height && touched.height}
                errorMessage={errors.height}
                color={colors.secondaryColor2}
                maxLength={5}
                IconRight={() => <Text style={styles.inputRightText}>{t('personal.meters')}</Text>}
                errorBorder={errors.height && touched.height && commonStyles.errorBoxBorderColor}
              />
              <FormInput
                label={t('personal.weight')}
                placeholder=""
                value={values.weight}
                keyboardType={'numeric'}
                maxLength={5}
                onChangeText={handleChange('weight')}
                error={errors.weight && touched.weight}
                errorMessage={errors.weight}
                color={colors.secondaryColor2}
                IconRight={() => <Text style={styles.inputRightText}>{t('personal.pounds')}</Text>}
                errorBorder={errors.weight && touched.weight && commonStyles.errorBoxBorderColor}
              />
              {/* <RadioButton /> */}
              <View style={{ gap: hp(8) }}>
                <Text style={styles.bloodGpLable}>{t('personal.blood_type')}</Text>
                <View style={styles.bloodGroupContainer}>
                  <FlatList
                    horizontal={true}
                    ref={ScrollRef}
                    showsHorizontalScrollIndicator={false}
                    renderItem={({ item }) => {
                      return (
                        <TouchableOpacity
                          style={[
                            styles.bloodGroupBox,
                            {
                              backgroundColor: item.label === bloodGroup ? colors.mainColor : null,
                            },
                          ]}
                          key={item.id}
                          onPress={() => {
                            setBG(item.label);
                          }}
                        >
                          <Text style={{ ...font(400, 16, colors.primaryColor1) }}>
                            {item.label}
                          </Text>
                        </TouchableOpacity>
                      );
                    }}
                    keyExtractor={(item) => item.id}
                    data={bloodGroupData}
                  />
                  <TouchableOpacity
                    style={styles.slideButton}
                    onPress={() => {
                      if (ScrollRef.current) {
                        ScrollRef.current.scrollToEnd({ animated: true });
                      }
                    }}
                  >
                    <FrameIcon />
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.bottomButtonContainer}>
                <PrimaryButton
                  title={t('primary_Button.following')}
                  buttonStyles={styles.buttonStyles}
                  textStyles={styles.textStyles}
                  onPress={() => {
                    handleSubmit();
                  }}
                  loading={loading}
                />
              </View>
            </View>
          )}
        </Formik>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    flexGrow: 1,
    alignItems: 'center',
    backgroundColor: colors.backgroundColor,
    paddingHorizontal: 16,
  },
  bottomButtonContainer: { padding: 16, alignItems: 'center', marginTop: hp(40) },
  inputContainer: {
    marginBottom: hp(10),
    width: wp(328),
    justifyContent: 'center',
    marginTop: hp(48),
    gap: hp(16),
  },
  logoCenter: {
    justifyContent: 'center',
    alignItems: 'center',
    gap: hp(20),
  },
  logo: {
    width: wp(52),
    height: hp(45),
    aspectRatio: 1,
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

  bloodGroupContainer: {
    borderWidth: 1,
    borderColor: colors.textInputColor,
    flex: 1,
    justifyContent: 'space-between',
    flexDirection: 'row',
    backgroundColor: colors.textInputColor,
    borderRadius: 10,
  },
  bloodGroupBox: {
    margin: 7,
    display: 'flex',
    flexDirection: 'row',
    paddingVertical: 6,
    borderRadius: 10,
    paddingHorizontal: 16,
  },
  slideButton: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 5,
  },
  inputRightText: { ...font(400, 14, colors.descriptionColor) },
  bloodGpLable: { marginBottom: hp(5), ...font(400, 14, colors.descriptionColor) },
});
export default AccountProfile;
