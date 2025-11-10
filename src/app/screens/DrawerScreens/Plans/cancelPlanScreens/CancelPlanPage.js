import {
  ImageBackground,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState } from 'react';
import { RateBackground } from '../../../../../assets/image';
import { CloseIconCircle, FormInput, PrimaryButton } from '../../../../components';
import { colors, hp, wp, pixel, font, commonStyles } from '../../../../utils';
import { goBack, navigate } from '../../../../navigation/RouterServices';
import { Checkbox } from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';
import { setCancelPlanDetails } from '../../../../redux/plans/PlanSlice';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { Formik } from 'formik';
import { CancelPlanOtherReasonSchema } from '../../../../utils/validations/validationSchema';
import { useTranslation } from 'react-i18next';

function CancelPlanPage1() {
  const { t } = useTranslation();
  const [loading, setLoading] = useState();
  const dispatch = useDispatch();
  const [inputValue, setInputValue] = useState('');
  const [selectReason, setSelectReason] = useState();

  const cancelInfo = [
    {
      id: 1,
      title: t('cancel_plan.reason_price'),
    },
    {
      id: 2,
      title: t('cancel_plan.reason_benefits'),
    },
    {
      id: 3,
      title: t('cancel_plan.reason_performance'),
    },
    {
      id: 4,
      title: t('cancel_plan.reason_not_using'),
    },
    {
      id: 5,
      title: t('cancel_plan.reason_other'),
    },
  ];

  const CustomCheckBox = ({ status = false, title = 'Si', color = '#0080FF', onPress }) => {
    return (
      <TouchableOpacity
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
        }}
        onPress={onPress}
      >
        <Checkbox status={status ? 'checked' : 'unchecked'} color={color} />
        <Text style={{ ...font(400, 14, colors.descriptionColor) }}>{title}</Text>
      </TouchableOpacity>
    );
  };
  return (
    <SafeAreaView style={styles.container}>
      <ImageBackground source={RateBackground} style={{ alignItems: 'center' }} resizeMode="cover">
        <View style={styles.innerContainer}>
          <View style={styles.iconStyle}>
            <CloseIconCircle
              containerStyle={{ backgroundColor: colors.boxColor, height: 30, width: 30 }}
              onPress={() => goBack()}
            />
          </View>
          <View style={{ padding: pixel(40) }}>
            <Text style={{ ...font(600, 20, colors.primaryColor1), textAlign: 'center' }}>
              {t('cancel_plan.title')}
            </Text>
          </View>
          <Text style={{ ...font(600, 16, colors.primaryColor1), textAlign: 'center' }}>
            {t('cancel_plan.subtitle')}
          </Text>
          <Text style={{ ...font(400, 12, colors.descriptionColor), textAlign: 'center' }}>
            {t('cancel_plan.select_all')}
          </Text>

          <KeyboardAwareScrollView>
            <View
              style={{
                justifyContent: 'center',
                alignItems: 'flex-start',
                paddingLeft: wp(80),
                paddingVertical: hp(40),
                gap: wp(10),
              }}
            >
              {Array.isArray(cancelInfo) && cancelInfo.length > 1
                ? cancelInfo.map((item) => (
                    <CustomCheckBox
                      status={selectReason == item?.id}
                      key={item?.id}
                      onPress={() => setSelectReason(item?.id)}
                      title={item?.title}
                    />
                  ))
                : null}
            </View>
            {selectReason == 5 ? (
              <Formik
                enableReinitialize
                initialValues={{
                  otherReason: '',
                }}
                validationSchema={CancelPlanOtherReasonSchema}
                onSubmit={(values) => {
                  dispatch(
                    setCancelPlanDetails({
                      reason: values.otherReason,
                    })
                  ),
                    navigate('CancelPlanPage2');
                }}
              >
                {({ handleChange, handleSubmit, touched, errors, values }) => (
                  <>
                    <View style={{ paddingHorizontal: wp(20), paddingBottom: hp(20) }}>
                      <FormInput
                        label={t('cancel_plan.other_reason_label')}
                        placeholder={t('cancel_plan.other_reason_placeholder')}
                        color={colors.descriptionColor}
                        value={values.otherReason}
                        onChangeText={handleChange('otherReason')}
                        error={errors.otherReason && touched.otherReason}
                        errorMessage={errors.otherReason}
                        errorBorder={
                          errors.otherReason &&
                          touched.otherReason &&
                          commonStyles.errorBoxBorderColor
                        }
                      />
                    </View>
                    <View style={{ alignItems: 'center', paddingTop: hp(50) }}>
                      <PrimaryButton
                        title={t('primary_Button.ready')}
                        buttonStyles={[styles.buttonStyles]}
                        textStyles={styles.textStyles}
                        onPress={() => {
                          handleSubmit();
                        }}
                        loading={loading}
                      />
                    </View>
                  </>
                )}
              </Formik>
            ) : null}
            {selectReason != 5 ? (
              <View style={{ alignItems: 'center' }}>
                <PrimaryButton
                  title={t('primary_Button.following')}
                  buttonStyles={[styles.buttonStyles]}
                  textStyles={styles.textStyles}
                  onPress={() => {
                    dispatch(
                      setCancelPlanDetails({
                        reason:
                          selectReason == 5 ? inputValue : cancelInfo[selectReason - 1]?.title,
                      })
                    ),
                      navigate('CancelPlanPage2');
                  }}
                  loading={loading}
                />
              </View>
            ) : null}
          </KeyboardAwareScrollView>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
}

export default CancelPlanPage1;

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
    // alignItems: "center",
    // flex: 1,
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
