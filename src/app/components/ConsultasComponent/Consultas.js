import React from 'react';
import PropTypes from 'prop-types';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useTranslation } from 'react-i18next';
// Utils
import { colors, font, hp, wp } from '../../utils';
// Components
import CommonHeader from '../CommonHeader';
import FormInput from '../input/FormInput';
import PrimaryButton from '../PrimaryButton';
import { FlatList } from 'react-native-gesture-handler';
import UserDetailBox from '../detailBox/UserDetailBox';
import { navigate } from '../../navigation/RouterServices';

function Consultas({
  headerTitle = 'Consulta médica',
  innerTitle = '¡Ya casi estamos contigo! ',
  value,
  setValue,
  selectedOption,
  onPressActualiza,
  onPressEmpezar,
  videoOnPress,
  chatOnPress,
  loading = false,
  error = null,
  errorMessage = null,
  beneficiaryList,
  selectedUserId,
  setSelectedUserId,
  appointmentType,
  isBilling = false,
  isOutOffice = false,
  isOutOfficeScheduleMessage = '',
}) {
  const { t } = useTranslation();

  return (
    <SafeAreaView style={styles.container}>
      <CommonHeader title={headerTitle} />
      <KeyboardAwareScrollView
        contentContainerStyle={styles.scrollStyle}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.innerTitleTextStyle}>{innerTitle}</Text>
        <View style={styles.inputContainer}>
          <FormInput
            label={t('medical_consult.query_reason')}
            placeholder=""
            value={value}
            onChangeText={(message) => setValue(message)}
            minHeight={hp(120)}
            multiline={true}
            containerStyle={styles.boxContainer}
            color={colors.secondaryColor2}
            error={error}
            errorMessage={errorMessage}
          />
        </View>
        <View style={{ width: '83%' }}>
          <View style={styles.tabStyle}>
            <Text style={styles.titleBox}>{t('medical_consult.method_of_contact')}</Text>
            <View style={styles.box}>
              <TouchableOpacity
                style={[styles.radioButton, selectedOption === 1 && styles.selectedRadioButton]}
                onPress={videoOnPress}
              >
                <Text style={styles.radioButtonText}>{t('medical_consult.video_call')}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.radioButton, selectedOption !== 1 && styles.selectedRadioButton]}
                onPress={chatOnPress}
              >
                <Text style={styles.radioButtonText}>{t('medical_consult.chat')}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {Array.isArray(beneficiaryList) &&
          beneficiaryList?.length > 0 && (
            <View style={{ width: '83%' }}>
              <Text style={styles.titleBox}>{t('medical_consult.for_whom')}</Text>
              <FlatList
                data={beneficiaryList}
                contentContainerStyle={{ gap: hp(20) }}
                renderItem={({ item }) => {
                  const fullName = `${item.first_name} ${item.last_name}`;
                  return (
                    <UserDetailBox
                      userName={fullName}
                      imageSource={item?.avatar}
                      id={item?.id}
                      showDeleteIcon={false}
                      isRadioButton
                      isChecked={item?.id === selectedUserId}
                      onTap={() => setSelectedUserId(item?.id)}
                      age={item?.age}
                      sex={item?.sex}
                    />
                  );
                }}
                keyExtractor={(item) => item.id}
              />
            </View>
          )}

        <Text style={styles.innerDescTextStyle}>
          {t('medical_consult.share_medical_record')}
        </Text>
        {isOutOffice && (
          <Text style={[styles.innerDescTextStyle, { ...font(400, 12, colors.cancelPrimaryColor) }]}>
            {isOutOfficeScheduleMessage}
          </Text>
        )}
        {(Array.isArray(beneficiaryList) &&
          beneficiaryList?.length === 0 &&
          appointmentType === 'pediatric') ? (
          <>
            <Text style={styles.innerDescTextStyle}>
              {t('medical_consult.no_beneficiaries')}
            </Text>
            <PrimaryButton
              title={t('medical_consult.add_beneficiary')}
              buttonStyles={styles.buttonStyles}
              textStyles={styles.textStyles}
              onPress={() => navigate('Plans')}
              loading={loading}
            />
          </>
        ) : (
          <PrimaryButton
            title={
              isOutOffice ?
                t('medical_consult.try_also') :
                isBilling ?
                  t('medical_consult.pay_consultation') :
                  t('medical_consult.start_medical_consultion')
            }
            buttonStyles={styles.buttonStyles}
            textStyles={styles.textStyles}
            onPress={onPressActualiza}
            loading={loading}
          />
        )}
        <PrimaryButton
          title={t('medical_consult.update_your_medical_record')}
          buttonStyles={[
            styles.buttonStyles,
            {
              backgroundColor: colors.backgroundColor,
              borderColor: colors.primaryColor1,
              borderWidth: 1,
            },
          ]}
          textStyles={styles.textStyles}
          onPress={onPressEmpezar}
        />
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
}

Consultas.propTypes = {
  headerTitle: PropTypes.string,
  innerTitle: PropTypes.string,
  value: PropTypes.string.isRequired,
  setValue: PropTypes.func.isRequired,
  selectedUserId: PropTypes.number.isRequired,
  setSelectedUserId: PropTypes.func.isRequired,
  onPressActualiza: PropTypes.func.isRequired,
  selectedOption: PropTypes.number.isRequired,
  onPressEmpezar: PropTypes.func.isRequired,
  videoOnPress: PropTypes.func.isRequired,
  chatOnPress: PropTypes.func.isRequired,
  loading: PropTypes.bool,
  error: PropTypes.bool,
  errorMessage: PropTypes.string,
  beneficiaryList: PropTypes.array,
  appointmentType: PropTypes.string.isRequired,
  isBilling: PropTypes.bool,
  isOutOffice: PropTypes.bool,
  isOutOfficeScheduleMessage: PropTypes.string,
};

export default Consultas;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundColor,
    paddingTop: hp(40),
  },
  textStyles: {
    ...font(400, 16, colors.primaryColor1),
  },
  buttonStyles: {
    backgroundColor: colors.mainColor,
    borderColor: colors.mainColor,
    borderWidth: 0.5,
    borderRadius: 10,
    height: hp(45),
    width: wp(328),
    marginTop: hp(20),
  },
  innerTitleTextStyle: {
    ...font(600, 28, colors.primaryColor1),
    marginVertical: 45,
    marginHorizontal: 50,
    textAlign: 'center',
  },
  innerDescTextStyle: {
    ...font(400, 12, colors.descriptionColor),
    marginTop: 30,
    textAlign: 'center',
    marginHorizontal: 50,
    lineHeight: 20,
  },
  scrollStyle: {
    alignItems: 'center',
    paddingBottom: 100,
  },
  inputContainer: {
    marginBottom: hp(10),
    width: wp(330),
    justifyContent: 'flex-start',
    marginTop: hp(20),
  },
  boxContainer: {
    // marginBottom: 15,
    marginVertical: 5,
  },
  tabStyle: {
    marginBottom: 15,
  },
  titleBox: { ...font(400, 14, colors.descriptionColor), marginBottom: 4 },
  box: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: colors.textInputColor,
    backgroundColor: colors.textInputColor,
    height: hp(44),
    borderRadius: 10,
    justifyContent: 'space-between',
    padding: 2,
  },
  radioButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
  },
  radioButtonText: {
    ...font(400, 16, colors.primaryColor1),
    textAlign: 'center',
    color: colors.primaryColor1,
  },
  selectedRadioButton: {
    backgroundColor: colors.mainColor,
    borderRadius: 10,
  },
});
