import React, { useEffect, useRef, useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, View, RefreshControl } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useFocusEffect } from '@react-navigation/native';

// components
import { AboutYourDay, CartItem, HomeHeader, Services } from '../../components';
// Utils
import { colors, font, hp } from '../../utils';
import {
  GetPersonalInfo,
  getPatinetPurchaseProduct,
} from '../../services/ScreenAPI/PersonalInfoAPI';
import { useDispatch, useSelector } from 'react-redux';
import LoadingModal from '../../components/Loders/LoadingModal';
import { navigate } from '../../navigation/RouterServices';
import {
  setAtmCard,
  setCredit,
  setDefaultAddress,
  setUserData,
} from '../../redux/LoginSignup/LoginSignupSlice';
import {
  setHealthData,
  setLatestMoodUpdate,
  setMoodValue,
  setVivantaConnect,
} from '../../redux/AboutYourDay/AboutYourDaySlice';
import { getHealthData } from '../../services/ScreenAPI/AboutYourDayAPI';
import Services1 from '../../components/HomeComponent/Service1';
import { getPaymentCards } from '../../services/ScreenAPI/PaymentAPI';
import { getTodayMood } from '../../services/ScreenAPI/MoodStatusAPI';
import dayjs from 'dayjs';
import { getAppointmentDetails } from '../../services/ScreenAPI/AppointmentAPI';
import { screenMappings } from '../../utils/getMerchant';
import { setColor, setFullObject, setImageURl } from '../../redux/Dashboard/DashboardSlice';
import { setAppointmentId } from '../../redux/Appointment/AppointmentSlice';
import { setSteps, setCurrentStep, setShowWalkThrough } from '../../redux/WalkTrough/WalkTroughSlice';
import Animated from 'react-native-reanimated';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';
import WalkThrough from '../../components/WalkThrough';
import { OneSignal } from 'react-native-onesignal';
import { REACT_APP_ONE_SIGNAL_APP_ID } from '@env';
import getCurrentLocation from '../../components/GoogleMap/getCurrentLocation';

function Home({ navigation }) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [previousOrderProduct, setPreviousOrderProduct] = useState([]);
  const { userData, token } = useSelector((store) => store.loginSignupReducer);
  const { steps, showWalkThrough, currentStep, finished } = useSelector((store) => store.WalkTroughReducer);

  const scrollViewRef = useRef(null);

  const [aboutYourDayPosition, setAboutYourDayPosition] = useState(null);
  const [servicesPosition, setServicesPosition] = useState(null);

  // Función para hacer el scroll animado a una posición específica
  const scrollToComponent = (yPosition) => {
    scrollViewRef.current?.scrollTo({
      y: yPosition,
      animated: true,
    });
  };

  async function getPurchaseProduct() {
    try {
      const response = await getPatinetPurchaseProduct({
        email: userData.email,
        external_id: userData.external_id,
      });
      setPreviousOrderProduct(response?.data?.data);
    } catch (e) {
      firebase.crashlytics().log('getPurchaseProduct() error');
      firebase.crashlytics().recordError(e);
    }
  }

  // get the personal info
  async function GetInfo() {
    try {
      const response = await GetPersonalInfo({ token });
      const address = response?.data?.user.addresses;
      const vivanta = response?.data?.user.vivantas;
      dispatch(setUserData(response?.data?.user));
      dispatch(setCredit(response?.data?.credits));

      if (Array.isArray(address) && address.length > 0) {
        address.map((item) => {
          item.is_default === 1 ? dispatch(setDefaultAddress(item)) : null;
        });
      }
      if (Array.isArray(vivanta) && vivanta.length > 0) {
        dispatch(setVivantaConnect(true));
      } else {
        dispatch(setVivantaConnect(false));
      }
    } catch (error) {
      firebase.crashlytics().log('get data failed Home');
      firebase.crashlytics().recordError(error);
    }
  }
  // Get the default card
  async function getAllPaymentCards() {
    try {
      const res = await getPaymentCards({ token });
      const cards = res?.data;
      if (Array.isArray(cards) && cards.length > 0) {
        cards.map((item) => {
          item.is_default === 1 ? dispatch(setAtmCard(item)) : null;
        });
      }
    } catch (error) {
      firebase.crashlytics().log('get all payment cards error');
      firebase.crashlytics().recordError(error);
    }
  }

  async function todayMood() {
    try {
      const res = await getTodayMood({ token });
      if (res?.data?.data) {
        await Promise.all(
          dispatch(setMoodValue(res?.data?.data?.value)),
          dispatch(
            setLatestMoodUpdate(dayjs(res?.data?.data?.created_at, 'DD/MM').format('DD/MM/YYYY'))
          )
        );
      } else {
        await Promise.all(dispatch(setMoodValue(null)), dispatch(setLatestMoodUpdate(null)));
      }
    } catch (error) {
      firebase.crashlytics().log('Get mood data error');
      firebase.crashlytics().recordError(error);
    }
  }

  async function handleHealthData() {
    try {
      const res = await getHealthData({ token });
      dispatch(setHealthData(res?.data));
    } catch (error) {
      firebase.crashlytics().log('handleHealthData');
      firebase.crashlytics().recordError(error);
    }
  }

  async function refreshData() {
    try {
      setRefreshing(true);
      await Promise.all([await todayMood(), await handleHealthData(), await GetInfo()]).catch(
        (error) => {
          setRefreshing(false);
          firebase.crashlytics().log('refreshData home js error');
          firebase.crashlytics().recordError(error);
        }
      );
    } catch (e) {
      firebase.crashlytics().log('refreshData home js root error');
      firebase.crashlytics().recordError(e);
      setRefreshing(false);
    } finally {
      setRefreshing(false);
    }
  }
  async function loadFirstTimeData() {
    try {
      setLoading(true);
      await Promise.all([todayMood(), handleHealthData(), GetInfo()]).catch((e) => {
        setLoading(false);
        firebase.crashlytics().log('loadFirstTimeData() error');
        firebase.crashlytics().recordError(e);
      });
    } catch (e) {
      setLoading(false);
      firebase.crashlytics().log('loadFirstTimeData() root error');
      firebase.crashlytics().recordError(e);
    } finally {
      setLoading(false);
    }
    await getAllPaymentCards();
    await getPurchaseProduct();
  }
  const getAppointmentInfo = async (id) => {
    try {
      setLoading(true);
      const response = await getAppointmentDetails({
        token,
        appointment_id: id,
      });
      if (response?.data?.data?.type) {
        setLoading(false);
        const { color, imageUrl, fullObject } = screenMappings[response?.data?.data?.type];
        await Promise.all([
          dispatch(setColor(color)),
          dispatch(setImageURl(imageUrl)),
          dispatch(setFullObject(fullObject)),
          dispatch(setAppointmentId(id)),
        ]);

        if (
          response?.data?.data?.status === 'ongoing' ||
          response?.data?.data?.status === 'assigned'
        ) {
          const doctor = {
            _id: response?.data?.data?.doctor?.id,
            appointmentId: response?.data?.data?.id,
            avatar: response?.data?.data?.doctor?.avatar,
            name: response?.data?.data?.doctor?.full_name,
            username: response?.data?.data?.doctor?.chat_username,
            sex: response?.data?.data?.doctor?.sex,
            type: response?.data?.data?.type,
          };
          if (response?.data?.channel === 'call') {
            doctor.vonageSessionId = response?.data?.data?.patientVideo?.session_id;
            doctor.token = response?.data?.data?.patientVideo?.token;
          }
          navigate('ChatScreen', { doctor });
        } else {
          navigate('MedicalConsultation');
        }
      }
    } catch (error) {
      firebase.crashlytics().log('getAppointmentInfo() error');
      firebase.crashlytics().recordError(error);
      setLoading(false);
      Alert.alert(t('Error.somthing_went_wrong'));
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      GetInfo();
    }, [])
  );

  useEffect(() => {
    const loadAllSteps = async () => {
      dispatch(setSteps([
        {
          id: 1,
          title: `¡Hola ${userData?.first_name}!`,
          content: 'Bienvenido a EasyMD. Tu compañero de salud móvil.',
          primaryBtnText: 'Siguiente',
          primaryBtnCommand: 'next',
          themeBtnPrimary: 'secondary',
          nextStep: 2,
          isVisible: false,
          isVoid: true,
        },
        {
          id: 2,
          title: '',
          content: 'Nos alegra mucho que estes aca. Exploremos juntos las opciones que te ofrecemos para cuidar tu salud.',
          primaryBtnText: 'Empezar tutorial',
          primaryBtnCommand: 'next',
          secondaryBtnText: 'Omitir tutorial',
          secondaryBtnCommand: 'close',
          prevStep: 1,
          nextStep: 3,
          isVisible: false,
          isVoid: true,
        },
        {
          id: 3,
          title: 'Consultas Inmediatas',
          content: 'Con EasyMD tienes acceso a consultas inmediatas en linea.',
          primaryBtnText: 'Siguiente',
          primaryBtnCommand: 'next',
          themeBtnPrimary: 'secondary',
          prevStep: 2,
          nextStep: 4,
          isVisible: false,
          isVoid: false,
        },
        {
          id: 4,
          content: 'Elige entre consultas medicas, psicológicas y pediátricas. Habla con un doctor en linea, obtén tu diagnostico y receta medica.',
          primaryBtnText: 'Siguiente',
          primaryBtnCommand: 'next',
          themeBtnPrimary: 'secondary',
          prevStep: 3,
          nextStep: 5,
          isVisible: false,
          isVoid: false,
        },
        {
          id: 5,
          title: 'Directorio de especialistas',
          content: 'Aquí encontrarás distintos tipos de especialidades, en las cuales podrás agendar tus citas físicas o virtuales en tan solo segundos.',
          primaryBtnText: 'Siguiente',
          primaryBtnCommand: 'next',
          themeBtnPrimary: 'secondary',
          prevStep: 4,
          nextStep: 6,
          isVisible: false,
          isVoid: false,
        },
        {
          id: 6,
          title: 'Estado de ánimo',
          content: 'Podrás llevar un registro de tus emociones diariamente.',
          primaryBtnText: 'Siguiente',
          primaryBtnCommand: 'next',
          themeBtnPrimary: 'secondary',
          prevStep: 5,
          nextStep: 7,
          isVisible: false,
          isVoid: false,
        },
        {
          id: 7,
          content: 'Registra tu estado de ánimo diariamente; esto nos ayudará a saber cuándo brindarte la ayuda que necesitas.',
          primaryBtnText: 'Siguiente',
          primaryBtnCommand: 'next',
          themeBtnPrimary: 'secondary',
          prevStep: 6,
          nextStep: 8,
          isVisible: false,
          isVoid: false,
        },
        {
          id: 8,
          title: 'Servicios EasyMD',
          content: 'Encuentra farmacias, especialistas, laboratorios y mucho más, estés donde estés.',
          primaryBtnText: 'Siguiente',
          primaryBtnCommand: 'next',
          themeBtnPrimary: 'secondary',
          prevStep: 7,
          nextStep: 9,
          isVisible: false,
          isVoid: false,
        },
        {
          id: 9,
          content: 'Desde la sección @nFarmacias@n, ordena tus medicamentos y productos de una selección de tus farmacias mas cercanas.',
          primaryBtnText: 'Siguiente',
          primaryBtnCommand: 'next',
          themeBtnPrimary: 'secondary',
          prevStep: 8,
          nextStep: 10,
          isVisible: false,
          isVoid: false,
          isCard: true,
        },
        {
          id: 10,
          content: 'Desde @nEasyLab@n, podrás agendar tus citas de laboratorio a domicilio. Disfruta de realizar tus pruebas desde la comodidad de tu hogar o trabajo.',
          primaryBtnText: 'Siguiente',
          primaryBtnCommand: 'next',
          themeBtnPrimary: 'secondary',
          prevStep: 9,
          nextStep: 11,
          isVisible: false,
          isVoid: false,
          isCard: true,
        },
        {
          id: 11,
          content: 'Desde @nAgenda con Especialistas@n, accederás a un amplio directorio de especialistas médicos con los que podrás agendar tu cita presencial, en tu hogar o en tu lugar de trabajo.',
          primaryBtnText: 'Siguiente',
          primaryBtnCommand: 'next',
          themeBtnPrimary: 'secondary',
          prevStep: 10,
          nextStep: 12,
          isVisible: false,
          isVoid: false,
          isCard: true,
        },
        {
          id: 12,
          content: 'En @nClínicas@n, encontraras un directorio con clínicas de todo tipo con las cuales podrás agendar tu cita, virtual o presencial.',
          primaryBtnText: 'Siguiente',
          primaryBtnCommand: 'next',
          themeBtnPrimary: 'secondary',
          prevStep: 11,
          nextStep: 13,
          isVisible: false,
          isVoid: false,
          isCard: true,
        },
        {
          id: 13,
          content: '¿Necesitas apoyo después de una lesión? En nuestra sección de @nFisioterapia@n encontrarás clínicas especializadas, tanto a domicilio como de forma presencial.',
          primaryBtnText: 'Siguiente',
          primaryBtnCommand: 'next',
          themeBtnPrimary: 'secondary',
          prevStep: 12,
          nextStep: 14,
          isVisible: false,
          isVoid: false,
          isCard: true,
        },
        {
          id: 14,
          content: '¿Hora de una limpieza dental? Encuentra clínicas odontológicas en la sección @nOdontología@n y agenda tu cita.',
          primaryBtnText: 'Siguiente',
          primaryBtnCommand: 'next',
          themeBtnPrimary: 'secondary',
          prevStep: 13,
          nextStep: 15,
          isVisible: false,
          isVoid: false,
          isCard: true,
        },
        {
          id: 15,
          content: 'Desde @nWellness@n, podrás encontrar todo para el cuidado personal y la salud física.',
          primaryBtnText: 'Siguiente',
          primaryBtnCommand: 'next',
          themeBtnPrimary: 'secondary',
          prevStep: 14,
          nextStep: 16,
          isVisible: false,
          isVoid: false,
          isCard: true,
        },
        {
          id: 16,
          content: '¿Estresado? Encuentra nuestra sección @nMedita@n e inicia una sesión de meditación guiada desde la app.',
          primaryBtnText: 'Siguiente',
          primaryBtnCommand: 'next',
          themeBtnPrimary: 'secondary',
          prevStep: 15,
          nextStep: 17,
          isVisible: false,
          isVoid: false,
          isCard: true,
        },
        {
          id: 17,
          title: '¿Aun tienes dudas?',
          content: 'Contactanos directo a nuestra linea de Whatsapp.',
          primaryBtnText: '+1 (786) 905-1879',
          primaryBtnCommand: 'whatsappRedirect',
          primaryIconName: 'whatsapp',
          secondaryBtnText: 'Terminar tutorial',
          secondaryBtnCommand: 'close',
          prevStep: 15,
          isVisible: false,
          isVoid: true,
        },
      ]));
    };
    loadAllSteps();
    loadFirstTimeData();
  }, []);

  useEffect(() => {
    async function getPermission() {
      const hasNotificationPermission = await OneSignal.Notifications.getPermissionAsync();
      if (hasNotificationPermission && !finished) {
        dispatch(setShowWalkThrough(true));
      }
    }

    async function getLocation() {
      getCurrentLocation((pos) => {
        OneSignal.User.addTag('location', `${pos?.latitude},${pos?.longitude}`);
      });
    }

    if (REACT_APP_ONE_SIGNAL_APP_ID) {
      OneSignal.initialize(REACT_APP_ONE_SIGNAL_APP_ID);
    }

    if (userData?.external_id) {
      OneSignal.login(userData?.external_id);
    }


    getPermission();
    getLocation();
  }, [userData?.external_id]);

  useEffect(() => {
    const canShowWalkThrough = () => {
      if (steps?.length > 0) {
        if (showWalkThrough) {
          dispatch(setCurrentStep(steps[0]));
        }
      }
    };
    canShowWalkThrough();
  }, [steps, showWalkThrough]);

  useEffect(() => {
    if (currentStep?.id === 4) {
      scrollToComponent(aboutYourDayPosition);
    } else if (currentStep?.id === 7) {
      scrollToComponent(servicesPosition);
    }
  }, [currentStep]);

  const handleRefresh = async () => {
    refreshData();
  };

  const handleLayout = (event, setPosition) => {
    const { y } = event.nativeEvent.layout;
    setPosition(y);
  };

  const getDataForServices = (currentStep) => {
    if (currentStep?.id === 3) {
      return steps?.[2];
    } else if (currentStep?.id === 4) {
      return steps?.[3];
    } else {
      return {
        id: 4,
        isVisible: false,
        isVoid: false,
      };
    }
  };

  return (
    <View style={styles.containerBox}>
      <HomeHeader
        navigation={navigation}
        username={userData?.first_name}
        activeAppointment={userData?.active_appointment_id}
        isPremium={userData?.active_plan}
        onActiveAppoitmentPress={async () => {
          await getAppointmentInfo(userData?.active_appointment_id);
        }}
        onSeePlansTap={() => navigate('EasyMdPlans')}
      />

      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { /* handleRefresh */ }} />}
        ref={scrollViewRef}
      >
        <WalkThrough
          data={steps?.[0]}>
          <View />
        </WalkThrough>

        <WalkThrough
          data={steps?.[1]}>
          <View />
        </WalkThrough>

        <WalkThrough
          data={getDataForServices(currentStep)}>
          <Services1 />
        </WalkThrough>

        <View
          onLayout={(event) => handleLayout(event, setAboutYourDayPosition)}
        >
          <AboutYourDay />
        </View>

        <View
          onLayout={(event) => handleLayout(event, setServicesPosition)}
        >
          <Services />
        </View>

        <WalkThrough
          data={steps?.[16]}>
          <View />
        </WalkThrough>

        {Array.isArray(previousOrderProduct) && previousOrderProduct.length > 0 && (
          <View style={styles.easymdBoxStyle}>
            <Text style={{ ...font(600, 20, colors.primaryColor1) }}>
              {t('dashboard.Order_again')}
            </Text>
            <FlatList
              data={previousOrderProduct}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              style={{ gap: 15 }}
              numColumns={2}
              scrollEnabled={false}
              columnWrapperStyle={{
                justifyContent: 'space-between',
                paddingVertical: 10,
              }}
              renderItem={({ item }) => {
                return <CartItem item={item} isIncementAllow={false} buttonName={'Comprar'} />;
              }}
            />
          </View>
        )}
        <View style={{ height: hp(100) }} />
      </Animated.ScrollView>
      <LoadingModal visible={loading} />
    </View>
  );
}

export default Home;

const styles = StyleSheet.create({
  containerBox: {
    flex: 1,
    backgroundColor: colors.backgroundColor,
  },
  easymdBoxStyle: {
    paddingHorizontal: 17,
    marginTop: 20,
  },
});
