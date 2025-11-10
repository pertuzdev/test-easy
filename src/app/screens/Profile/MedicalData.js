import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, View, SafeAreaView, Text, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import SelectDropdown from 'react-native-select-dropdown';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
// Components
import CommonHeader from '../../components/CommonHeader';
import FormInput from '../../components/input/FormInput';
import LoadingModal from '../../components/Loders/LoadingModal';
import { ArrowDownCircleIcon, PrimaryButton } from '../../components';
// redux
import { useDispatch, useSelector } from 'react-redux';
import { setUserData } from '../../redux/LoginSignup/LoginSignupSlice';
// Utils
import { colors, hp, wp, font, pixel } from '../../utils';
import commonStyles from '../../utils/commonStyles';
import { MedicalSchema } from '../../utils/validations/validationSchema';

// services
import { UpdateMedicalInfo } from '../../services/ScreenAPI/Register';
import {
  GetAllergies,
  GetConditions,
  UpdateDrugAllergies,
  UpdateMedicalConditions,
} from '../../services/ScreenAPI/MedicalInfoAPI';
import { GetPersonalInfo } from '../../services/ScreenAPI/PersonalInfoAPI';

import MedicaLDataModal from './MedicaLDataModal';
import { Formik } from 'formik';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';
import { notify } from '../../utils/notifications';

export default function MedicalData() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { userData, token } = useSelector((store) => store.loginSignupReducer);
  const [gender, setGender] = useState(userData?.sex);
  const [bloodGroup, setBloodGroup] = useState();
  const [conditionlist, setConditionsList] = useState([]);
  const [allergiesList, setAllergiesList] = useState([]);

  const [loading, setLoading] = useState(false);
  const [modalVisibleAllergies, setModalVisibleAllergies] = useState(false);
  const [modalVisibleConditions, setModalVisibleConditions] = useState(false);

  const GenderData = {
    male: t('personal.male'),
    female: t('personal.female'),
  };
  const bloodGroupData = ['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'];

  const handleBloodGroup = (selectedItem, index) => {
    setBloodGroup(selectedItem);
  };
  const handleGenderSelection = (selectedItem, index) => {
    setGender(selectedItem);
  };

  // Get the Medical Conditions Names
  async function getConditions() {
    try {
      const res = await GetConditions({ token });
      setConditionsList(createDropdownArray(res?.data.data));
    } catch (error) {
      firebase.crashlytics().log('MedicalData getConditions() error');
      firebase.crashlytics().recordError(error);
    }
  }
  // Get the allergies Names
  async function getAllergies() {
    try {
      const res = await GetAllergies({ token });
      setAllergiesList(createDropdownArray(res?.data.data));
    } catch (error) {
      firebase.crashlytics().log('MedicalData getAllergies() error');
      firebase.crashlytics().recordError(error);
    }
  }

  const createDropdownArray = (data) => {
    try {
      const newArray = data?.map((item) => ({ key: item?.id, value: item?.name }));
      return newArray;
    } catch (e) {
      firebase.crashlytics().log('MedicalData createDropdownArray() error');
      firebase.crashlytics().recordError(e);
      return [];
    }
  };
  const arrayAllergies = createDropdownArray(userData?.drug_allergies);
  const arrayConditions = createDropdownArray(userData?.conditions);
  const [temporaryAllergieslist, settemporaryAllergiesList] = useState(arrayAllergies);
  const [temporaryConditionlist, settemporaryConditionList] = useState(arrayConditions);

  async function medicalAllergiesUpdate() {
    await UpdateDrugAllergies({
      allergies: temporaryAllergieslist.map((item) => ({ id: item })),
      token,
    });
  }

  async function medicalConditionUpdate() {
    await UpdateMedicalConditions({
      conditions: temporaryConditionlist.map((item) => ({ id: item })),
      token,
    });
  }

  async function medicalInfoUpdate(value) {
    await UpdateMedicalInfo({
      gender,
      bloodGroup,
      token,
      height: value.height,
    });
  }

  // get the personal info
  async function getInfo() {
    setLoading(true);
    try {
      const response = await GetPersonalInfo({ token });
      await Promise.all([dispatch(setUserData(response?.data?.user))]);
    } catch (error) {
      firebase.crashlytics().log('MedicalData getInfo() get data failed ProfileData');
      firebase.crashlytics().recordError(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getAllergies();
    getConditions();
    getInfo();
  }, []);

  const submitChanges = async (values) => {
    try {
      setLoading(true);
      await Promise.all([
        medicalInfoUpdate(values),
        medicalConditionUpdate(),
        medicalAllergiesUpdate(),
        getInfo(),
      ]);
      notify({
        title: t('vitals.status.success'),
        description: t('profile.profile_success_update'),
        type: 'success',
      });
    } catch (error) {
      firebase.crashlytics().log('error on submitChanges');
      firebase.crashlytics().recordError(error);
      notify({
        title: t('vitals.errorTitle'),
        description: error?.message || t('profile.error_on_update'),
        type: 'error',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeAreaViewContainer}>
      <CommonHeader title={t('profile.medical_data')} />
      <Formik
        validationSchema={MedicalSchema}
        initialValues={{
          height: userData?.height || '',
        }}
        onSubmit={(values) => {
          submitChanges(values);
        }}
      >
        {({ handleChange, handleSubmit, touched, errors, values }) => (
          <KeyboardAwareScrollView>
            <View style={styles.mainContainer}>
              {/* gender */}
              <MedicalDataDropDownInput
                label={t('personal.gender')}
                onSelect={handleGenderSelection}
                data={Object.values(GenderData)}
                placeholder={userData?.sex}
              />
              {/* Height */}
              <FormInput
                label={t('profile.Height(in meters)')}
                placeholder={'1.65'}
                labelText={{ color: colors.primaryColor1 }}
                value={values?.height ? values.height.toString() : ''}
                error={errors.height && touched.height}
                keyboardType={'numeric'}
                maxLength={5}
                errorMessage={errors.height}
                IconRight={() => (
                  <Text style={{ ...font(400, 14, colors.primaryColor1) }}>mts.</Text>
                )}
                onChangeText={handleChange('height')}
                color={colors.descriptionColor}
                errorBorder={errors.height && touched.height && commonStyles.errorBoxBorderColor}
              />

              {/* BloodGroup */}
              <MedicalDataDropDownInput
                label={t('personal.blood_type')}
                data={bloodGroupData}
                onSelect={handleBloodGroup}
                placeholder={userData?.type_of_blood || bloodGroupData[0].toString()}
              />

              {/* Allergies Conditions */}
              <View>
                <Text style={styles.dropDownTitleText}>
                  {t('medical_history.allergies_label')}
                </Text>
                <TouchableOpacity
                  style={styles.modalInputContainer}
                  onPress={() => setModalVisibleAllergies(true)}
                >
                  <View style={styles.pillContainer}>
                    {temporaryAllergieslist.map((item, i) => (
                      <View style={[styles.pill, { width: '40%', margin: 5 }]} key={item?.key}>
                        <Text numberOfLines={1} style={{ ...font(400, 12) }}>
                          {item.value}
                        </Text>
                      </View>
                    ))}
                  </View>

                  <ArrowDownCircleIcon onPress={() => { }} />
                </TouchableOpacity>
              </View>
              {/* Medical conditions*/}

              <View>
                <Text style={styles.dropDownTitleText}>
                  {t('medical_history.condition_label')}
                </Text>
                <TouchableOpacity
                  style={styles.modalInputContainer}
                  onPress={() => setModalVisibleConditions(true)}
                >
                  <View style={styles.pillContainer}>
                    {temporaryConditionlist.map((item, i) => (
                      <View style={[styles.pill, { width: '40%', margin: 5 }]} key={item?.key}>
                        <Text numberOfLines={1} ellipsizeMode="tail" style={{ ...font(400, 12) }}>
                          {item.value}
                        </Text>
                      </View>
                    ))}
                  </View>
                  <ArrowDownCircleIcon onPress={() => { }} />
                </TouchableOpacity>
              </View>
              <PrimaryButton
                title={t('primary_Button.save_changes')}
                onPress={() => {
                  handleSubmit();
                }}
                textStyles={{ ...font(400, 16) }}
              />
            </View>
          </KeyboardAwareScrollView>
        )}
      </Formik>

      <MedicaLDataModal
        modalVisible={modalVisibleAllergies}
        setModalVisible={setModalVisibleAllergies}
        data={allergiesList}
        title="Seleccionar alergias"
        selectedData={createDropdownArray(userData?.drug_allergies)}
        setSelectedData={(arr) => settemporaryAllergiesList(arr)}
      />
      <MedicaLDataModal
        modalVisible={modalVisibleConditions}
        setModalVisible={setModalVisibleConditions}
        data={conditionlist}
        title="Seleccione condiciones médicas"
        selectedData={createDropdownArray(userData?.conditions)}
        setSelectedData={(arr) => settemporaryConditionList(arr)}
      />
      <LoadingModal visible={loading} />
    </SafeAreaView>
  );
}

export const MedicalDataDropDownInput = ({
  label = 'label',
  data,
  onSelect,
  placeholder = ' ',
  error = false,
}) => {
  const dropDownRef = useRef(null);
  return (
    <View style={styles.dropDownBoxStyle}>
      <Text style={styles.dropDownTitleText}>{label}</Text>
      <View style={[styles.row_center, { marginTop: hp(5) }]}>
        <SelectDropdown
          ref={dropDownRef}
          data={data}
          defaultButtonText={placeholder}
          buttonStyle={[
            styles.dropdownContainer,
            { borderColor: error ? colors.labColor : null, borderWidth: error ? 1 : 0 },
          ]}
          buttonTextStyle={styles.dropDownTextStyle}
          renderDropdownIcon={() => (
            <ArrowDownCircleIcon
              onPress={() => {
                dropDownRef.current?.openDropdown();
              }} />
          )}
          onSelect={onSelect}
          buttonTextAfterSelection={(selectedItem) => {
            return selectedItem || ' ';
          }}
          rowTextForSelection={(item) => {
            return item;
          }}
          dropdownIconPosition="right"
          showsVerticalScrollIndicator={false}
          rowStyle={styles.rowStyle}
          rowTextStyle={styles.rowTextStyle}
          selectedRowTextStyle={{ color: colors.blueColor }}
          dropdownStyle={styles.dropDownStyles}
          statusBarTranslucent
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  safeAreaViewContainer: { flex: 1, backgroundColor: colors.whiteColor, paddingTop: hp(40) },
  mainContainer: { padding: pixel(30), gap: 16 },
  dropDownTitleText: { ...font(400, 14, colors.primaryColor1) },
  dropDownBoxStyle: { width: '100%' },
  dropDownTextStyle: {
    textAlign: 'left',
    fontSize: 14,

    color: colors.primaryColor1,
  },
  dropDownStyles: {
    borderRadius: 8,
    textAlign: 'left',
  },
  rowTextStyle: {
    textAlign: 'left',
    color: colors.descriptionColor,
    fontSize: 14,
  },
  rowStyle: {
    backgroundColor: colors.whiteColor,
    height: 40,
  },
  dropDownIcon: {
    height: pixel(24),
    width: pixel(34),
    backgroundColor: colors.primaryColor1,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondBox: {
    marginBottom: 40,
  },
  dropdownContainer: {
    backgroundColor: colors.textInputColor,
    width: '100%',
    borderRadius: 10,
    height: pixel(44),
  },
  pill: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    backgroundColor: colors.mainColor,
    margin: pixel(2),
    borderRadius: 12,
    width: '60%',
  },
  pillContainer: { width: '90%', flexDirection: 'row', flexWrap: 'wrap' },
  modalInputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: wp(6),
    marginTop: 5,
    borderRadius: 12,
    backgroundColor: colors.boxColor,
  },
});
