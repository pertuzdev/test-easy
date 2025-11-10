import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, SafeAreaView, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
// Utils
import { font, colors, hp, wp, pixel } from '../../../utils';
// assets
import { logo } from '../../../../assets/icons';
// router
import { navigate } from '../../../navigation/RouterServices';
// Components
import GenericIcon from '../../../components/vector_icon/GenericIcon';
import { CommonHeader, PrimaryButton } from '../../../components';
// services
import {
  GetAllergies,
  GetConditions,
  UpdateDrugAllergies,
  UpdateMedicalConditions,
} from '../../../services/ScreenAPI/MedicalInfoAPI';
import MedicalHistoryDropdown from './MedicalHistoryDropdown';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';

function MedicalHistory() {
  const { registerToken } = useSelector((store) => store.loginSignupReducer);
  const [conditionlist, setConditionsList] = useState([]);
  const [allergiesList, setAllergiesList] = useState([]);
  const [loading, setLoading] = useState(false);
  const { t } = useTranslation();
  const [temporaryConditionlist, settemporaryConditionList] = useState([]);
  const [temporaryAllergieslist, settemporaryAllergiesList] = useState([]);
  const [modalVisibleConditions, setModalVisibleConditions] = useState(false);
  const [modalVisibleAllergies, setModalVisibleAllergies] = useState(false);

  const createDropdownArray = (data) => {
    try {
      const newArray = data?.map((item) => ({ key: item?.id, value: item?.name }));
      return newArray;
    } catch (e) {
      firebase.crashlytics().log('createDropdownArray');
      firebase.crashlytics().recordError(e);
      return [];
    }
  };

  // Get the Medical Conditions Names
  async function getConditions() {
    try {
      const res = await GetConditions({
        token: registerToken,
      });
      setConditionsList(createDropdownArray(res?.data.data));
    } catch (error) {
      firebase.crashlytics().log('getConditions');
      firebase.crashlytics().recordError(error);
    }
  }
  // Get the allergies Names
  async function getAllergies() {
    try {
      const res = await GetAllergies({
        token: registerToken,
      });
      setAllergiesList(createDropdownArray(res?.data.data));
    } catch (error) {
      firebase.crashlytics().log('getAllergies');
      firebase.crashlytics().recordError(error);
    }
  }
  // update only allergies
  async function updateAllergies() {
    setLoading(true);
    try {
      await UpdateDrugAllergies({
        allergies: temporaryAllergieslist.map((item) => ({ id: item })),
        token: registerToken,
      });
      navigate('MoreMedicalInfo');
    } catch (error) {
      firebase.crashlytics().log('update allergies error');
      firebase.crashlytics().recordError(error);
    } finally {
      setLoading(false);
    }
  }
  // update only conditions
  async function updateConditions() {
    setLoading(true);
    try {
      await UpdateMedicalConditions({
        conditions: temporaryConditionlist.map((item) => ({ id: item })),
        token: registerToken,
      });
      navigate('MoreMedicalInfo');
    } catch (error) {
      firebase.crashlytics().log('updateConditions() update allergies error');
      firebase.crashlytics().recordError(error);
    } finally {
      setLoading(false);
    }
  }

  // Update the allergies and medical conditions
  async function updateAllergiesAndConditions() {
    setLoading(true);
    try {
      await UpdateDrugAllergies({
        allergies: temporaryAllergieslist.map((item) => ({ id: item })),
        token: registerToken,
      });
      await UpdateMedicalConditions({
        conditions: temporaryConditionlist.map((item) => ({ id: item })),
        token: registerToken,
      });
      navigate('MoreMedicalInfo');
    } catch (error) {
      firebase.crashlytics().log('update allergies and conditions error');
      firebase.crashlytics().recordError(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getConditions();
    getAllergies();
  }, []);

  function DropDownIconBox() {
    return (
      <View style={styles.dropDownIcon}>
        <GenericIcon
          name={'chevron-down'}
          style={{
            fontSize: pixel(25),
            color: colors.whiteColor,
          }}
          isMaterialCommunityIcons={true}
        />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeAreaViewContainer}>
      <CommonHeader />
      <View style={styles.logoCenter}>
        <Image source={logo} style={styles.logo} />
        <Text style={{ ...font(600, 20), marginVertical: 10 }}>{t('medical_history.heading')}</Text>
      </View>

      <KeyboardAwareScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        extraScrollHeight={hp(2)}
      >
        <View style={styles.inputContainer}>
          <View style={styles.dropDownBoxStyle}>
            <Text style={styles.dropDownTitleText}>{t('medical_history.allergies_label')}</Text>
            <TouchableOpacity
              style={styles.modalInputContainer}
              onPress={() => setModalVisibleAllergies(true)}
            >
              <View style={styles.pillContainer}>
                {temporaryAllergieslist.map((item, i) => (
                  <View style={styles.pill} key={item?.key}>
                    <Text numberOfLines={1} ellipsizeMode="tail" style={{ ...font(400, 12) }}>
                      {item.value}
                    </Text>
                  </View>
                ))}
              </View>
              <DropDownIconBox />
            </TouchableOpacity>
          </View>
          <View style={styles.dropDownBoxStyle}>
            <Text style={styles.dropDownTitleText}>{t('medical_history.condition_label')}</Text>
            <TouchableOpacity
              style={styles.modalInputContainer}
              onPress={() => setModalVisibleConditions(true)}
            >
              <View style={styles.pillContainer}>
                {Array.isArray(temporaryConditionlist) && temporaryConditionlist.length < 1 ? (
                  <Text style={{ ...font(400, 14, colors.descriptionColor) }}>Ansiedad</Text>
                ) : (
                  <>
                    {temporaryConditionlist.map((item) => (
                      <View style={styles.pill} key={item?.key}>
                        <Text numberOfLines={1} ellipsizeMode="tail" style={{ ...font(400, 12) }}>
                          {item.value}
                        </Text>
                      </View>
                    ))}
                  </>
                )}
              </View>
              <DropDownIconBox />
            </TouchableOpacity>
          </View>
          <MedicalHistoryDropdown
            modalVisible={modalVisibleAllergies}
            setModalVisible={setModalVisibleAllergies}
            data={allergiesList}
            title="Seleccionar alergias"
            selectedData={temporaryAllergieslist}
            setSelectedData={(arr) => settemporaryAllergiesList(arr)}
            onClose={() => setModalVisibleAllergies(false)}
          />
          <MedicalHistoryDropdown
            modalVisible={modalVisibleConditions}
            setModalVisible={setModalVisibleConditions}
            data={conditionlist}
            title="Seleccione condiciones médicas"
            selectedData={temporaryConditionlist}
            setSelectedData={(arr) => settemporaryConditionList(arr)}
            onClose={() => setModalVisibleConditions(false)}
          />
        </View>
        <View style={styles.secondBox}>
          <View style={[styles.center, { padding: 16 }]}>
            <PrimaryButton
              title={t('primary_Button.save')}
              loading={loading}
              buttonStyles={styles.buttonStyles}
              textStyles={styles.textStyles}
              onPress={() => {
                if (temporaryAllergieslist.length < 1 && temporaryConditionlist.length < 1) {
                  navigate('MoreMedicalInfo');
                } else if (temporaryConditionlist.length < 1) {
                  updateAllergies();
                } else if (temporaryAllergieslist.length < 1) {
                  updateConditions();
                } else {
                  updateAllergiesAndConditions();
                }
              }}
            />
          </View>
        </View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  dropDownTitleText: { ...font(400, 14, colors.descriptionColor) },
  dropDownBoxStyle: { width: '100%' },
  safeAreaViewContainer: { flex: 1, backgroundColor: colors.backgroundColor, paddingTop: hp(40) },
  dropDownIcon: {
    width: wp(40),
    backgroundColor: colors.primaryColor1,
    height: hp(25),
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondBox: {
    marginBottom: 40,
  },

  container: {
    flexGrow: 1,
    alignItems: 'center',
    backgroundColor: colors.backgroundColor,
    paddingHorizontal: 16,
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  inputContainer: {
    width: wp(328),
    gap: hp(20),
    marginTop: hp(48),
    alignItems: 'center',
    flex: 1,
  },
  logoCenter: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.backgroundColor,
  },
  logo: {
    width: wp(55),
    height: hp(55),
    aspectRatio: 1,
  },
  buttonStyles: {
    backgroundColor: colors.mainColor,
    borderColor: colors.primaryColor1,
    borderRadius: 10,
    height: hp(45),
    width: wp(328),
  },
  textStyles: {
    ...font(400, 16, colors.primaryColor1),
  },
  row_center: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalInputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: wp(6),
    marginTop: 5,
    borderRadius: 12,
    backgroundColor: colors.boxColor,
  },
  pillContainer: { width: '90%', flexDirection: 'row', flexWrap: 'wrap' },
  pill: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    backgroundColor: colors.mainColor,
    margin: pixel(5),
    borderRadius: 12,
    width: '40%',
    paddingHorizontal: 5,
  },
});
export default MedicalHistory;
