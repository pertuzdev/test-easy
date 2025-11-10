import { StyleSheet, Text, View, FlatList, SafeAreaView } from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ScrollView } from 'react-native-virtualized-view';
import { useTranslation } from 'react-i18next';
// Utils
import { colors, font, hp, pixel, wp } from '../utils';
// Component
import PrimaryButton from './PrimaryButton';
import PlanIcon from './vector_icon/PlanIcon';
import { CustomCircleIcon } from './CommonUseIcon';
import CommonHeader from './CommonHeader';
import Switch from './Switch';
import LoadingModal from './Loders/LoadingModal';
import EmptyList from './ServiceCommonComponent/EmptyList';
import RBsheetContainer from './RBsheetContainer';
// Services
import {
  GetAvailablePlans,
  downgradePlan,
  getDowngradeInformation,
  getUpgradeInformation,
} from '../services/ScreenAPI/PlansAPI';
import {
  setDeliveryAmount,
  setSelectedCoupon,
  setUserData,
} from '../redux/LoginSignup/LoginSignupSlice';
import { GetPersonalInfo } from '../services/ScreenAPI/PersonalInfoAPI';
// routes
import { navigate } from '../navigation/RouterServices';
// redux
import { setPlanCart } from '../redux/Dashboard/DashboardSlice';
// assets
import { PurchasePlanLottie } from '../../assets';
import { setUploadedFilesURLS } from '../redux/Cart/CartSlice';
import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';

// Create the plan Structure
export const PlanView = ({
  BuyPlanFlag = true,
  onPress,
  price,
  id,
  benefits,
  isMonth,
  currentPlan,
  buyPlanText,
  gradientColor1 = '#9269BF',
  gradientColor2 = '#8957C0',
  btnTitle,
}) => {
  const { t } = useTranslation();

  const heading = {
    1: t('plan.basic'),
    2: t('plan.plus'),
    3: t('plan.premium'),
    4: t('plan.pediatrico'),
  };

  return (
    <View style={styles.container}>
      <PlanIcon gradientColor1={gradientColor1} gradientColor2={gradientColor2} width={'100%'}>
        <View style={styles.textContainer}>
          <Text style={{ ...font(600, 20, colors.whiteColor) }}>{heading[id]}</Text>
          <Text style={{ ...font(600, 28, colors.whiteColor) }}>
            ${price}/{isMonth ? t('plan.month') : t('plan.year')}
          </Text>
        </View>
      </PlanIcon>

      <FlatList
        data={benefits || []}
        style={styles.flatlistContainer}
        renderItem={({ item }) => {
          return (
            <View style={styles.rowContainer}>
              <CustomCircleIcon
                iconName={'check'}
                iconSize={pixel(14)}
                iconColor={colors.whiteColor}
                containerStyle={{
                  height: pixel(18),
                  width: pixel(18),
                  backgroundColor: colors.primaryColor1,
                }}
              />
              <Text style={{ ...font(400, 14, colors.primaryColor1) }}>{item?.name}</Text>
            </View>
          );
        }}
      />
      {BuyPlanFlag ? (
        currentPlan ? (
          <PrimaryButton
            textStyles={{ ...font(600, 12, colors.descriptionColor) }}
            title={t('plan.current_plan')}
            buttonStyles={{ width: wp(160) }}
            disabled
          />
        ) : (
          <PrimaryButton
            textStyles={{ ...font(600, 12) }}
            title={btnTitle}
            buttonStyles={{ width: wp(160) }}
            onPress={onPress}
          />
        )
      ) : (
        <Text style={{ ...font(600, 14, colors.descriptionColor) }}>{buyPlanText}</Text>
      )}
    </View>
  );
};

export const EasyMdPlans = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const downgradePlanRef = useRef();
  const [monthSection, setMonthSection] = useState(true);
  const [loading, setLoading] = useState(false);
  const [plansData, setPlansData] = useState([]);
  const [isUpgradePlan, setIsUpgradePlan] = useState(false);
  const [downgradePlanId, setDowngradePlanId] = useState();
  const [downgradePlanDetails, setDowngradePlanDetails] = useState(null);
  const { userData, token } = useSelector((store) => store.loginSignupReducer);

  const getButtonTitle = (plan) => {
    if (!userData?.active_plan) {
      return t('plan.buy_plan', { name: plan?.name });
    } else if (plan?.id < userData?.active_plan?.id) {
      return t('plan.change_plan');
    } else if (plan?.id > userData?.active_plan?.id) {
      return t('plan.upgrade_plan');
    } else if (plan?.id == userData?.active_plan?.id && monthSection) {
      return t('plan.change_plan');
    } else if (plan?.id == userData?.active_plan?.id && !monthSection) {
      return t('plan.upgrade_plan');
    }
    return null;
  };

  const getGradientColor = (index) => {
    const gradientColors = [
      ['#F9894B', '#F96E21'],
      ['#39F', '#0080FF'],
      ['#9269BF', '#8957C0'],
      ['#FFE584', '#FFCA00'],
    ];
    return gradientColors[index];
  };

  const PlanObject =
    Array.isArray(plansData) && plansData.length > 0
      ? plansData.map((plan, index) => {
        const gradientColors = getGradientColor(index);
        return {
          id: plan?.id,
          gradientColor1: gradientColors[0],
          gradientColor2: gradientColors[1],
          benefits: plan?.benefits,
          prices: plan?.prices,
          otherData: plan,
          btnTitle: getButtonTitle(plan, index),
        };
      })
      : [];

  async function GetInfo() {
    try {
      const response = await GetPersonalInfo({ token });
      dispatch(setUserData(response?.data?.user));
    } catch (error) {
      firebase.crashlytics().log('get data failed Home');
      firebase.crashlytics().recordError(error);
    }
  }

  // Get the Upgrade information
  async function getUprgradeInfo(id, period, item) {
    setLoading(true);
    try {
      const res = await getUpgradeInformation({ token, planId: id, period });
      if (res?.data) {
        Promise.all([
          setIsUpgradePlan(true),
          dispatch(
            setPlanCart({
              item: item?.otherData,
              duration: monthSection ? 'month' : 'year',
              isUpgradePlan,
              upgradePlanDetails: res?.data,
            })
          ),
          dispatch(setSelectedCoupon({})),
          dispatch(setDeliveryAmount(null)),
          dispatch(setUploadedFilesURLS([])),
          navigate('PlanUpgradeCart'),
        ]);
      }
    } catch (error) {
      firebase.crashlytics().log('get upgrade plan info error');
      firebase.crashlytics().recordError(error);
    } finally {
      setLoading(false);
    }
  }

  // Get the downgrade information
  async function getDowngradeInfo(id, period) {
    setLoading(true);
    try {
      const res = await getDowngradeInformation({ token, planId: id, period });
      setDowngradePlanDetails(res?.data);
      setDowngradePlanId(id);
      downgradePlanRef.current.open();
    } catch (error) {
      firebase.crashlytics().log('get downgrade plan info error');
      firebase.crashlytics().recordError(error);
    } finally {
      setLoading(false);
    }
  }

  // downgrade the plan
  async function doDowngradePlan() {
    setLoading(true);
    try {
      const res = await downgradePlan({ token, planId: downgradePlanId });
      downgradePlanRef.current.close();
      GetInfo();
      navigate('LottieContainer', { lottieFile: PurchasePlanLottie, navigateTo: 'Plans' });
    } catch (error) {
      firebase.crashlytics().log('get upgrade plan info error');
      firebase.crashlytics().recordError(error);
    } finally {
      setLoading(false);
    }
  }

  // Get the Available Data
  async function GetPlansData() {
    setLoading(true);
    try {
      const res = await GetAvailablePlans({ token });
      setPlansData(res?.data?.data);
    } catch (error) {
      firebase.crashlytics().log('get upgrade plan info error');
      firebase.crashlytics().recordError(error);
    } finally {
      setLoading(false);
    }
  }

  // Change the tab state
  const handleValue = (value) => {
    if (value == 2) {
      setMonthSection(false);
    } else {
      setMonthSection(true);
    }
  };

  useEffect(() => {
    GetPlansData();
  }, []);

  const renderItem = ({ item }) => {
    return (
      <View style={{ paddingLeft: wp(20), paddingRight: wp(10), paddingBottom: hp(80) }}>
        <PlanView
          price={monthSection ? item?.prices[0].monthly_price : item?.prices[0].yearly_price}
          id={item?.id}
          benefits={item?.benefits}
          isMonth={monthSection}
          btnTitle={item?.btnTitle}
          currentPlan={
            item?.id === userData?.active_plan?.id &&
            ((userData?.active_plan?.duration === 'month' && monthSection) ||
              (userData?.active_plan?.duration === 'year' && !monthSection))
          }
          onPress={async () => {
            if (!userData?.active_plan) {
              Promise.all([
                dispatch(
                  setPlanCart({
                    item: item?.otherData,
                    duration: monthSection ? 'month' : 'year',
                    isUpgradePlan,
                  })
                ),
                dispatch(setSelectedCoupon({})),
                dispatch(setDeliveryAmount(null)),
                dispatch(setUploadedFilesURLS([])),
                navigate('PlanCart'),
              ]);
            } else if (item?.id < userData?.active_plan?.id) {
              Promise.all(getDowngradeInfo(item?.id, monthSection ? 'month' : 'year'));
            } else if (item?.id >= userData?.active_plan?.id) {
              Promise.all(getUprgradeInfo(item?.id, monthSection ? 'month' : 'year', item));
            }
          }}
          gradientColor1={item?.gradientColor1}
          gradientColor2={item?.gradientColor2}
        />
      </View>
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.backgroundColor, paddingTop: hp(40) }}>
      <CommonHeader title={t('plan.header_title')} />
      <View style={{ padding: pixel(24) }}>
        <Switch label1={t('plan.monthly')} label2={t('plan.yearly')} value={handleValue} />
      </View>
      {Array.isArray(plansData) && plansData.length > 0 ? (
        <ScrollView>
          <FlatList
            data={PlanObject}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item, index) => index.toString()}
            renderItem={renderItem}
          />
        </ScrollView>
      ) : (
        <EmptyList title={t('plan.no_plans')} />
      )}
      <RBsheetContainer rbsheetRef={downgradePlanRef} height={hp(550)}>
        <View
          style={{
            padding: pixel(46),
            paddingHorizontal: wp(18),
          }}
        >
          <Text style={{ ...font(600, 16, colors.primaryColor1), textAlign: 'center' }}>
            {t('plan.confirm_change')}
          </Text>
          <View style={{ gap: 20, paddingHorizontal: wp(16), paddingVertical: hp(5) }}>
            <Text style={{ ...font(400, 12, colors.descriptionColor), textAlign: 'center' }}>
            {t('plan.not_benefits_available')}
            </Text>
            <View style={{ height: hp(150) }}>
              <FlatList
                data={downgradePlanDetails?.benefits}
                renderItem={({ item }) => (
                  <View style={styles.benefitContainer}>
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
                title={t('plan.proceed_downgrade_plan')}
                buttonStyles={{
                  backgroundColor: colors.labColor,
                }}
                textStyles={{ ...font(400, 16, colors.whiteColor) }}
                onPress={() => {
                  doDowngradePlan();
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
                onPress={() => downgradePlanRef.current.close()}
              />
            </View>
          </View>
        </View>
      </RBsheetContainer>
      <LoadingModal visible={loading} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    minHeight: hp(523),
    width: wp(329),
    paddingBottom: hp(40),
    borderRadius: 12,
    alignSelf: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    backgroundColor: colors.boxColor,
  },
  textContainer: {
    alignItems: 'center',
    paddingVertical: hp(30),
    gap: hp(10),
  },
  flatlistContainer: { gap: hp(12), marginVertical: hp(30) },
  rowContainer: {
    flexDirection: 'row',
    gap: 8,
    width: '80%',

    marginHorizontal: wp(23),
    marginVertical: hp(5),
    alignItems: 'center',
  },
  benefitContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingLeft: wp(30),
    margin: 2,
  },
});
