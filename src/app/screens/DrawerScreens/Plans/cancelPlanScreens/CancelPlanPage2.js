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
import { useTranslation } from 'react-i18next';

import { setCancelPlanDetails } from '../../../../redux/plans/PlanSlice';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { Formik } from 'formik';
import {
  CancelPlanSubscribeSchema,
  CancelPlanUnSubscribeSchema,
} from '../../../../utils/validations/validationSchema';

function CancelPlanPage2() {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const [selectReason, setSelectReason] = useState();

  const { cancelPlanDetails } = useSelector((store) => store.PlanReducer);
  const { t } = useTranslation();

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
        <Checkbox.Android status={status ? 'checked' : 'unchecked'} color={color} />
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
            {t('cancel_plan.question')}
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
              <CustomCheckBox
                status={selectReason == 1}
                onPress={() => setSelectReason(1)}
                title={t('cancel_plan.yes')}
              />
              <CustomCheckBox
                status={selectReason == 2}
                onPress={() => setSelectReason(2)}
                title={t('cancel_plan.no')}
              />
            </View>
            <Formik
              enableReinitialize
              initialValues={{
                UnsubscribeReason: '',
              }}
              validationSchema={CancelPlanUnSubscribeSchema}
              onSubmit={(values) => {
                dispatch(
                  setCancelPlanDetails({
                    ...cancelPlanDetails,
                    would_subscribe_again: 0,
                    would_subscribe_again_reason: values.UnsubscribeReason,
                  })
                ),
                  navigate('CancelPageFinal');
              }}
            >
              {({ handleChange, handleSubmit, touched, errors, values }) =>
                selectReason == 2 ? (
                  <>
                    <View style={{ paddingHorizontal: wp(20), paddingBottom: hp(20) }}>
                      <FormInput
                        label={t('cancel_plan.feedback_label')}
                        placeholder={t('cancel_plan.feedback_placeholder')}
                        color={colors.descriptionColor}
                        labelText={{
                          alignSelf: 'center',
                          ...font(400, 14, colors.descriptionColor),
                        }}
                        value={values.UnsubscribeReason}
                        multiline={true}
                        minHeight={hp(100)}
                        onChangeText={handleChange('UnsubscribeReason')}
                        error={!!(errors.UnsubscribeReason && touched.UnsubscribeReason)}
                        errorMessage={errors.UnsubscribeReason}
                        errorBorder={
                          errors.UnsubscribeReason &&
                          touched.UnsubscribeReason &&
                          commonStyles.errorBoxBorderColor
                        }
                      />
                    </View>
                    <View style={{ alignItems: 'center', paddingTop: hp(50) }}>
                      <PrimaryButton
                        title={t('primary_Button.done')}
                        buttonStyles={[styles.buttonStyles]}
                        textStyles={styles.textStyles}
                        onPress={() => {
                          handleSubmit();
                        }}
                        loading={loading}
                      />
                    </View>
                  </>
                ) : null
              }
            </Formik>
            <Formik
              enableReinitialize
              initialValues={{
                subscribeReason: '',
              }}
              validationSchema={CancelPlanSubscribeSchema}
              onSubmit={(values) => {
                dispatch(
                  setCancelPlanDetails({
                    ...cancelPlanDetails,
                    would_subscribe_again: 1,
                    would_subscribe_again_reason: values.subscribeReason,
                  })
                ),
                  navigate('CancelPageFinal');
              }}
            >
              {({ handleChange, handleSubmit, touched, errors, values }) =>
                selectReason == 1 ? (
                  <>
                    <View style={{ paddingHorizontal: wp(20), paddingBottom: hp(20) }}>
                      <FormInput
                        label={t('cancel_plan.resubscribe_time')}
                        placeholder={t('cancel_plan.feedback_placeholder')}
                        color={colors.descriptionColor}
                        value={values.subscribeReason}
                        multiline={true}
                        minHeight={hp(100)}
                        onChangeText={handleChange('subscribeReason')}
                        error={!!(errors.subscribeReason && touched.subscribeReason)}
                        errorMessage={errors.subscribeReason}
                        errorBorder={
                          errors.subscribeReason &&
                          touched.subscribeReason &&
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
                ) : null
              }
            </Formik>
          </KeyboardAwareScrollView>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
}

export default CancelPlanPage2;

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
