import { FlatList, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import CommonHeader from '../../../components/CommonHeader';
import {
  EmptyList,
  PrimaryButton,
  ProfileHeader,
  RBsheetContainer,
  UserDetailBox,
} from '../../../components';
import { colors, font, hp, pixel, wp } from '../../../utils';
import { useTranslation } from 'react-i18next';
import { navigate } from '../../../navigation/RouterServices';
import { ScrollView } from 'react-native-virtualized-view';
import RBSheet from 'react-native-raw-bottom-sheet';
import { useSelector } from 'react-redux';
import { DeleteBeneficiary, GetBeneficiary } from '../../../services/ScreenAPI/PlansAPI';
import CompanyItemPlaceholder from '../../../components/Loders/CompanyItemPlaceholder';
import { useIsFocused } from '@react-navigation/native';
import { PlanView } from '../../../components';
import dayjs from 'dayjs';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';

export default function Plans() {
  const { t } = useTranslation();
  const refRBSheet = useRef();
  const cancelPlanRef = useRef();
  const isFocused = useIsFocused();

  const [loading, setLoading] = useState(false);
  const [freeBeneficiary, setFreeBeneficiary] = useState(null);
  const { userData, token } = useSelector((store) => store.loginSignupReducer);
  const [beneficiarylist, setBeneficiaryList] = useState([]);
  const [beneficiaryDetail, setBeneficiaryDetail] = useState(null);
  const isBenefactor = userData?.benefactor;

  const planDetails = userData?.active_plan;

  const planPrice =
    planDetails?.duration === 'month'
      ? planDetails?.prices?.[0]?.monthly_price
      : planDetails?.prices?.[0]?.yearly_price;

  const expiryDate = dayjs(planDetails?.expires_at).format('DD/MM/YYYY');

  const PlanObject = [
    {
      gradientColor1: '#F9894B',
      gradientColor2: '#F96E21',
      prices: userData?.active_plan?.prices,
    },
    {
      gradientColor1: '#39F',
      gradientColor2: '#0080FF',
      prices: userData?.active_plan?.prices,
    },
    {
      gradientColor1: '#9269BF',
      gradientColor2: '#8957C0',
      prices: userData?.active_plan?.prices,
    },
    {
      gradientColor1: '#FFE584',
      gradientColor2: '#FFCA00',
      prices: userData?.active_plan?.prices,
    },
  ];
  async function getAllBeneficiary() {
    setLoading(true);
    try {
      const response = await GetBeneficiary({ token });
      setBeneficiaryList(response?.data?.beneficiaries);
      setFreeBeneficiary(response?.data?.allowed);
    } catch (error) {
      firebase.crashlytics().log('Get Plans error');
      firebase.crashlytics().recordError(error);
    } finally {
      setLoading(false);
    }
  }
  async function handleDeleteBeneficiary(id) {
    setLoading(true);
    refRBSheet.current.close();
    try {
      await DeleteBeneficiary({ id, token })
        .then((res) => console.log('delete beneficiary status', res?.status))
        .catch((err) => {
          firebase.crashlytics().log('delete beneficiary api error');
          firebase.crashlytics().recordError(err);
        });
    } catch (error) {
      firebase.crashlytics().log('handleDeleteBeneficiary error');
      firebase.crashlytics().recordError(error);
    } finally {
      setLoading(false);
      getAllBeneficiary();
    }
  }

  useEffect(() => {
    getAllBeneficiary();
  }, [isFocused]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerContainer}>
        <CommonHeader title={t('plan.my_plans')} />
        <View style={styles.profileContainer}>
          <ProfileHeader title={t('plan.basic')} />
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {userData?.active_plan ? (
          <>
            <View style={styles.myEasyMdStyle}>
              <Text style={{ ...font(600, 16, colors.primaryColor1) }}>Mi EasyMD ID</Text>
              <View
                style={{
                  backgroundColor: colors.boxColor,
                  borderRadius: pixel(20),
                  paddingVertical: pixel(5),
                  paddingHorizontal: pixel(10),
                }}
              >
                <Text style={{ ...font(400, 14, colors.descriptionColor) }}>
                  {userData?.easymd_id}
                </Text>
              </View>
            </View>
            <View style={styles.mainContainer}>
              <View style={{ gap: 20 }}>
                <Text style={{ ...font(600, 16, colors.primaryColor1) }}>
                  {isBenefactor ? t('plan.primary_holder') : t('plan.my_beneficiary')}
                </Text>
                {isBenefactor ? (
                  <UserDetailBox
                    userName={isBenefactor?.full_name}
                    imageSource={isBenefactor?.avatar}
                    id={isBenefactor?.id}
                    showDeleteIcon={false}
                  />
                ) : loading ? (
                  <CompanyItemPlaceholder />
                ) : Array.isArray(beneficiarylist) && beneficiarylist.length < 1 ? (
                  <EmptyList title="No existe ningún beneficiario" />
                ) : (
                  <FlatList
                    data={beneficiarylist}
                    refreshing={true}
                    onRefresh={() => getAllBeneficiary}
                    style={{ gap: hp(20) }}
                    renderItem={({ item }) => {
                      const fullname = `${item.first_name} ${item.last_name}`;
                      return (
                        <UserDetailBox
                          userName={fullname}
                          imageSource={item?.avatar}
                          id={item?.id}
                          onDeletePress={() => {
                            refRBSheet.current.open(), setBeneficiaryDetail(item);
                          }}
                        />
                      );
                    }}
                    keyExtractor={(item) => item.id}
                  />
                )}
              </View>
              {isBenefactor ? null : freeBeneficiary == 0 ? (
                <PrimaryButton
                  title={t('plan.buy_plan_for_other') + ' ' + '$ 3'}
                  textStyles={{ ...font(400, 16) }}
                  onPress={() => {
                    navigate('BeneficiaryCart');
                  }}
                />
              ) : (
                <PrimaryButton
                  title={t('Añade un beneficiario')}
                  textStyles={{ ...font(400, 16) }}
                  onPress={() => {
                    navigate('Beneficiary');
                  }}
                />
              )}
              <View style={{ paddingBottom: hp(40), gap: hp(10) }}>
                <Text style={{ ...font(600, 16, colors.primaryColor1) }}>
                  {t('plan.my_benefits')}
                </Text>
                <View style={{ paddingVertical: hp(40) }}>
                  <PlanView
                    BuyPlanFlag={false}
                    price={planPrice}
                    id={userData?.active_plan?.id}
                    benefits={userData?.active_plan?.benefits}
                    isMonth={planDetails?.duration === 'month'}
                    gradientColor1={PlanObject[userData?.active_plan?.id - 1]?.gradientColor1}
                    gradientColor2={PlanObject[userData?.active_plan?.id - 1]?.gradientColor2}
                    buyPlanText={
                      planDetails?.is_renewable == 1
                        ? 'Próximo debito: ' + expiryDate
                        : 'Expira: ' + expiryDate
                    }
                  />
                </View>
                <PrimaryButton
                  title={t('plan.see_other_plan')}
                  textStyles={{ ...font(400, 16) }}
                  onPress={() => navigate('EasyMdPlans')}
                />
                {planDetails?.is_renewable === 1 ? (
                  <PrimaryButton
                    title={t('plan.cancel_my_plan')}
                    buttonStyles={{
                      backgroundColor: colors.labColor,
                    }}
                    textStyles={{ ...font(400, 16, colors.whiteColor) }}
                    onPress={() => cancelPlanRef.current.open()}
                  />
                ) : null}
              </View>
            </View>
          </>
        ) : (
          <View style={[styles.mainContainer, { paddingVertical: hp(100) }]}>
            <EmptyList
              title="Aun no tienes un plan EasyMD"
              subtitle={'Con un plan EasyMD podrás acceder a \n consultas medicas, psicológicas y \npediátricas ilimitadas, ademas de muchos \ndescuentos dentro la app.'}
            />
            <PrimaryButton
              title={t('primary_Button.see_plan')}
              textStyles={{ ...font(400, 16) }}
              onPress={() => navigate('EasyMdPlans')}
            />
          </View>
        )}
      </ScrollView>
      {/* Delete Beneficiary */}
      <RBSheet
        ref={refRBSheet}
        height={hp(350)}
        closeOnPressMask={false}
        customStyles={customStyles}
      >
        <View style={{ alignItems: 'center', gap: 20, paddingVertical: hp(20) }}>
          <Text
            style={{
              ...font(600, 16, colors.primaryColor1),
              width: '80%',
              textAlign: 'center',
            }}
          >
            {t('plan.delete_beneficiary')}
          </Text>
          <View style={{ alignItems: 'center', gap: 10 }}>
            <Text
              style={{
                ...font(600, 14, colors.descriptionColor),
                width: '80%',
                textAlign: 'center',
              }}
            >
              {beneficiaryDetail?.first_name + ' ' + beneficiaryDetail?.last_name}
            </Text>
            <Text
              style={{
                ...font(400, 14, colors.descriptionColor),
                width: '80%',
                textAlign: 'center',
              }}
            >
              EasyMD ID: {beneficiaryDetail?.id}
            </Text>
          </View>

          <PrimaryButton
            title={t('primary_Button.eliminate')}
            buttonStyles={{ backgroundColor: colors.cancelColor }}
            textStyles={{ ...font(400, 16, colors.whiteColor) }}
            onPress={() => handleDeleteBeneficiary(beneficiaryDetail?.id)}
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
            onPress={() => refRBSheet.current.close()}
          />
        </View>
      </RBSheet>

      {/* Cancel Plan RB sheet */}
      <RBsheetContainer rbsheetRef={cancelPlanRef} height={hp(550)}>
        <View style={{ padding: pixel(46), alignItems: 'center', paddingHorizontal: wp(18) }}>
          <Text style={{ ...font(600, 16, colors.primaryColor1), textAlign: 'center' }}>
            ¿Estás seguro que deseas cancelar {'\n'} tu Plan EasyMD?
          </Text>
          <View style={{ gap: 20, paddingHorizontal: wp(16), paddingVertical: hp(5) }}>
            <Text style={{ ...font(400, 12, colors.descriptionColor), textAlign: 'center' }}>
              Al cancelar tu suscripción los siguientes {'\n'} beneficios ya no estarán disponibles
              cuando caduque tu plan EasyMD:
            </Text>
            <View style={{ height: hp(150) }}>
              <FlatList
                data={userData?.active_plan?.benefits}
                renderItem={({ item }) => (
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 5,
                      paddingHorizontal: wp(80),
                      margin: 2,
                    }}
                  >
                    <View
                      style={{
                        height: pixel(5),
                        width: pixel(5),
                        borderRadius: pixel(5),
                        backgroundColor: colors.descriptionColor,
                      }}
                    />
                    <Text style={{ ...font(400, 12, colors.descriptionColor) }}>{item?.name}</Text>
                  </View>
                )}
              />
            </View>

            <View style={{ gap: 10 }}>
              <PrimaryButton
                title={t('plan.proceed_cancel_plan')}
                buttonStyles={{
                  backgroundColor: colors.labColor,
                }}
                textStyles={{ ...font(400, 16, colors.whiteColor) }}
                onPress={() => {
                  cancelPlanRef.current.close(), navigate('CancelPlanPage');
                }}
              />
              <PrimaryButton
                title={t('plan.cancel_my_req')}
                buttonStyles={{
                  backgroundColor: colors.whiteColor,
                  borderWidth: 1,
                  borderColor: colors.primaryColor1,
                }}
                textStyles={{ ...font(400, 16, colors.primaryColor1) }}
                onPress={() => cancelPlanRef.current.close()}
              />
            </View>
          </View>
        </View>
      </RBsheetContainer>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  myEasyMdStyle: {
    flexDirection: 'row',
    marginTop: hp(20),
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: wp(16),
  },
  container: { flex: 1, backgroundColor: colors.whiteColor },
  profileContainer: {
    paddingHorizontal: 17,
  },
  mainContainer: { gap: pixel(50), paddingHorizontal: wp(17), paddingVertical: hp(40) },
  headerContainer: {
    borderBottomRightRadius: 10,
    borderBottomLeftRadius: 10,
    paddingTop: hp(40),
    paddingBottom: 17,
    backgroundColor: colors.whiteColor,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 9,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4.65,
    elevation: 8,
    zIndex: 100,
  },
});
const customStyles = {
  wrapper: {
    backgroundColor: (93, 108, 112),
  },
  container: {
    borderTopRightRadius: 12,
    borderTopLeftRadius: 12,
    padding: pixel(20),
  },
  draggableIcon: {
    backgroundColor: colors.whiteColor,
  },
};
