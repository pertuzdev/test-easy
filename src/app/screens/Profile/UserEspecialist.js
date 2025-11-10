import { View, SafeAreaView, FlatList } from 'react-native';
import React, { useEffect, useState } from 'react';
import CommonHeader from '../../components/CommonHeader';
import { useTranslation } from 'react-i18next';
import { colors, hp } from '../../utils';
import DoctorDetailsBox from '../../components/detailBox/DoctorDetailsBox';
import { GetYourEspecialist } from '../../services/ScreenAPI/PlansAPI';
import { useDispatch, useSelector } from 'react-redux';
import FullPageLoading from '../../components/Loders/FullPageLoading';
import { EmptyList } from '../../components';
import { setDoctorId, setSelectDoctor } from '../../redux/Appointment/AppointmentSlice';
import { navigate } from '../../navigation/RouterServices';
import { setColor, setFullObject, setImageURl } from '../../redux/Dashboard/DashboardSlice';
import { AgendaSpectialist, HomeHeaderBackground } from '../../../assets/image';
import { EspecialistasLoading, EspecialistasLottie } from '../../../assets';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';

export default function UserEspecialist() {
  const { t } = useTranslation();
  const { token } = useSelector((store) => store.loginSignupReducer);
  const dispatch = useDispatch();
  const [data, setData] = useState();
  const [loading, setLoading] = useState(false);

  async function getUserEspecialist() {
    setLoading(true);
    try {
      const res = await GetYourEspecialist({ token });
      setData(res?.data?.data);
    } catch (error) {
      firebase.crashlytics().log('UserEspecialist getUserEspecialist() error');
      firebase.crashlytics().recordError(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getUserEspecialist();
  }, []);

  const renderContent = () => {
    if (loading) {
      return <FullPageLoading />;
    }

    if (Array.isArray(data) && data.length > 0) {
      return (
        <FlatList
          data={data}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <View style={{ margin: hp(10) }}>
              <DoctorDetailsBox
                dataObject={item}
                amountFlag
                ratingValue={item?.avg_rating}
                onTap={async () => {
                  dispatch(setColor(colors.mainColor));
                  dispatch(setImageURl(HomeHeaderBackground));
                  dispatch(
                    setFullObject({
                      key: '6',
                      text: t('dashboard.Agenda_con_Especialistas'),
                      color: colors.primaryColor1,
                      imageSource: AgendaSpectialist,
                      screen: 'SpecialistStart',
                      screenName: 'SpecialistStart',
                      searchPlaceholders: 'Busca una especialidad',
                      titleColor: colors.primaryColor1,
                      title: 'Especialistas',
                      type: 'specialty',
                      lottieFile: EspecialistasLottie,
                      loadingLottie: EspecialistasLoading,
                    })
                  );
                  await Promise.all([dispatch(setDoctorId(item?.id)), dispatch(setSelectDoctor({ ...item, isFree: true }))]);
                  navigate('SchedulingCalender');
                }}
              />
            </View>
          )}
        />
      );
    }

    return <EmptyList title="su especialista no está disponible" />;
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.whiteColor, paddingTop: hp(40) }}>
      <CommonHeader title={t('user_especialist')} />
      {renderContent()}
    </SafeAreaView>
  );
}
