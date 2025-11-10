import { FlatList, StyleSheet, Text, TouchableOpacity, ImageBackground, View } from 'react-native';
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
// Utils
import { colors, font, hp, wp, PremiumPlanData1 } from '../../utils';
// Assets
import {
  ConsultasMedicas1,
  ConsultasPediatricas1,
  ConsultasPsicologicas1,
} from '../../../assets/image';

import { LockBlueIcon } from '../../../assets/icons';
// navigation
import { navigate } from '../../navigation/RouterServices';
import { setColor, setFullObject, setImageURl } from '../../redux/Dashboard/DashboardSlice';
import { useDispatch, useSelector } from 'react-redux';
import Modal from 'react-native-modal';
import PrimaryButton from '../PrimaryButton';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { EspecialistasLoading, EspecialistasLottie } from '../../../assets';
import { setInstantAppointmentPrice } from '../../redux/LoginSignup/LoginSignupSlice';
import { GetAvailablePlans } from '../../services/ScreenAPI/PlansAPI';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';

const screenMappings = {
  ConsultasMedicas1: { color: colors.greenBox, imageUrl: ConsultasMedicas1 },
  ConsultasMedicas2: { color: colors.lavanda, imageUrl: ConsultasPsicologicas1 },
  ConsultasMedicas3: { color: colors.blueLight, imageUrl: ConsultasPediatricas1 },
};

export default function Services1() {
  const [isVertical] = useState({ direction: true, count: 0 });
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isLoadingPlans, setIsLoadingPlans] = useState(true);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const data = PremiumPlanData1();
  const { userData, token, instantAppointmentPrice } = useSelector((store) => store.loginSignupReducer);

  useEffect(() => {
    const getPlansAvailableData = async () => {
      try {
        if (isModalVisible) {
          setIsLoadingPlans(true);
          const res = await GetAvailablePlans({ token });
          const plansData = res?.data?.data;
          const basicPlan = plansData.find((item) => item.id === 1);
          let offerPrice = basicPlan?.prices?.[0]?.monthly_price;
          offerPrice = Number(Number(offerPrice || 4.99) * 0.8).toFixed(2);
          dispatch(setInstantAppointmentPrice(offerPrice));
        }
      } catch (error) {
        firebase.crashlytics().log('get all plans info error');
        firebase.crashlytics().recordError(error);
      } finally {
        setIsLoadingPlans(false);
      }
    };

    getPlansAvailableData();
  }, [isModalVisible]);

  function onClickButton(item) {
    if (!userData?.active_plan || (userData?.active_plan.id !== 4 && item.key === '3')) {
      setSelectedAppointment(item);
      setIsModalVisible(true);
    } else {
      navigateToAppointment(item);
    }
  }

  const navigateToAppointment = (item, isBilling = false) => {
    const mapping = screenMappings[item.screenName];
    if (mapping) {
      const { color, imageUrl } = mapping;
      dispatch(setColor(color));
      dispatch(setImageURl(imageUrl));
      dispatch(setFullObject({
        ...item,
        isBilling,
        lottieFile: EspecialistasLottie,
        loadingLottie: EspecialistasLoading,
      }));
      navigate(item.screen, item);
    } else {
      navigate(item.screen, item);
    }
  };

  return (
    <>
      <Text
        style={{ ...font(600, 14, colors.primaryColor1), paddingLeft: wp(17), marginVertical: 10 }}
      >
        {t('dashboard.services_Consultas')}
      </Text>

      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <FlatList
          horizontal={isVertical.direction}
          key={isVertical.count}
          scrollEnabled={false}
          data={data}
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          numColumns={isVertical.count}
          ItemSeparatorComponent={<View style={{ width: 15 }} />}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={{
                backgroundColor: item.bgColor || colors.primaryColor1,
                width: wp(160),
                flex: 1,
                borderRadius: 10,
                flexDirection: 'row-reverse',
              }}
              onPress={() => {
                onClickButton(item);
              }}
            >
              <Text
                style={{
                  position: 'absolute',
                  ...font(600, 14, item.color ? item.color : colors.whiteColor),
                  width: '75%',
                  zIndex: 10,
                  transform: [{ translateX: -15 }, { translateY: 5 }],
                }}
              >
                {item.text}
              </Text>
              <ImageBackground source={item.imageSource} style={styles.backgroundImage} />
              {(!userData?.active_plan || (userData?.active_plan.id !== 4 && item.key === '3')) && (
                <View
                  style={{
                    position: 'absolute',
                    zIndex: 10,
                    width: '90%',
                    transform: [{ translateY: 130 }],
                  }}>
                  <LockBlueIcon height={20} width={20} />
                </View>
              )}
            </TouchableOpacity>
          )}
        />
      </View>
      <Modal isVisible={isModalVisible}>
        <View style={{
          flex: 1,
          justifyContent: 'center',
        }}>
          <View style={{
            backgroundColor: colors.backgroundColor,
            padding: 20,
            borderRadius: 10,
          }}>
            <TouchableOpacity
              onPress={() => setIsModalVisible(false)}
              style={{
                alignSelf: 'flex-end',
              }}
            >
              <AntDesign name="close" size={24} color={colors.primaryColor1} />
            </TouchableOpacity>
            <Text style={{
              ...font(600, 20, colors.primaryColor1),
              textAlign: 'center',
              marginBottom: 20,
            }}>
              {t('dashboard.no_active_plan_title')}
            </Text>

            <Text style={{
              ...font(600, 16, colors.primaryColor1),
              textAlign: 'center',
              marginBottom: 10,
            }}>
              {t('dashboard.no_active_plan_message')}
            </Text>
            <PrimaryButton
              title={t('dashboard.go_to_plans')}
              onPress={() => {
                setIsModalVisible(false);
                navigate('Plans');
              }}
              buttonStyles={styles.btnBoxStyle}
              textStyles={styles.btnBoxTextStyle} />

            <View style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 10 }}>
              <View style={{ flex: 1, height: 1, backgroundColor: colors.primaryColor1 }} />
              <View>
                <Text style={{ width: 50, textAlign: 'center', ...font(600, 16, colors.primaryColor1) }}>O</Text>
              </View>
              <View style={{ flex: 1, height: 1, backgroundColor: colors.primaryColor1 }} />
            </View>

            <Text style={{
              ...font(600, 16, colors.primaryColor1),
              textAlign: 'center',
              marginBottom: 10,
            }}>
              {t('dashboard.single_consultation_message')}
            </Text>
            <PrimaryButton
              title={`${t('dashboard.buy_consultation')} $${instantAppointmentPrice}`}
              loading={isLoadingPlans}
              onPress={() => {
                setIsModalVisible(false);
                selectedAppointment && navigateToAppointment(selectedAppointment, true);
              }}
              buttonStyles={styles.btnBoxStyle}
              textStyles={styles.btnBoxTextStyle} />
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  heading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  serviceContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    width: '100%',
    marginVertical: 10,
    paddingRight: 20,
  },
  backgroundImage: {
    height: hp(180),
    width: wp(110),
    borderRadius: 10,
    overflow: 'hidden',
  },
  bgImage: {
    marginHorizontal: 7.5,
    marginVertical: 7.5,
    height: hp(100),
    flex: 1,
    backgroundColor: colors.backgroundColor,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 0.5 },
    shadowOpacity: 0.2,
    shadowRadius: 1.5,
    elevation: 5,
  },
  imageStyle: {
    flex: 1,
    paddingLeft: 7.5,
    paddingRight: 3,
    paddingVertical: 5,
    justifyContent: 'flex-end',
    paddingBottom: 10,
  },
  btnBoxStyle: { height: hp(40) },
  btnBoxTextStyle: { ...font(400, 16) },
  overlayText: {
    position: 'absolute',
    transform: [{ translateX: -50 }, { translateY: -50 }],
  },
});
