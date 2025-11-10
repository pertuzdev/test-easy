import React, { useEffect, useState } from 'react';
import { FlatList, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
// Components
import { CommonHeader, EmptyList, Switch } from '../../components';
import QueryDetailBox from '../../components/detailBox/QueryDetailBox';
import FullPageLoading from '../../components/Loders/FullPageLoading';
// utils
import { colors, hp } from '../../utils';
// services
import { getAppointmentDetails } from '../../services/ScreenAPI/AppointmentAPI';
// routes
import { navigate } from '../../navigation/RouterServices';
// assets
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import { useIsFocused } from '@react-navigation/core';
import CompanyItemPlaceholder from '../../components/Loders/CompanyItemPlaceholder';
import { setAppointmentDetails, setAppointmentId } from '../../redux/Appointment/AppointmentSlice';
import { screenMappings } from '../../utils/getMerchant';
import { setColor, setImageURl, setFullObject } from '../../redux/Dashboard/DashboardSlice';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';

dayjs.extend(customParseFormat);
dayjs.extend(localizedFormat);

export default function Appointments() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { userData, token } = useSelector((store) => store.loginSignupReducer);
  const isFocused_ = useIsFocused();
  const [totalAppointment, setTotalAppointment] = useState(null);
  const [loading, setLoading] = useState(false);
  const [appointmentLoading, setAppointmentLoading] = useState(false);
  const [appointmentList, setAppointmentList] = useState([]);
  const [pageAppointment, setPageAppointment] = useState(1);
  const [isFocused, setIsFocused] = useState(false);
  const [currentTab, setCurrentTab] = useState('1');

  function loadMoreAppointment() {
    if (!loading && !appointmentLoading && Array.isArray(appointmentList) && pageAppointment <= totalAppointment) {
      setPageAppointment(pageAppointment + 1);
    }
  }

  async function getAppointmentInfo() {
    if (pageAppointment === 1) {
      setLoading(true);
      setAppointmentList([]);
    } else {
      setAppointmentLoading(true);
    }
    try {
      const response = await getAppointmentDetails({
        token,
        page: pageAppointment,
        type: currentTab === '2' ? 'specialty' : 'general',
      });
      if (pageAppointment === 1) {setTotalAppointment(response?.data?.meta?.last_page);}
      if (pageAppointment !== 1) {
        const newAppointments = response?.data?.data;
        const objArray = [...appointmentList, ...newAppointments];
        let uniqueObjArray = [...new Set(objArray)];
        setAppointmentList(uniqueObjArray);
      } else {
        setAppointmentList(response?.data?.data);
      }
    } catch (error) {
      setAppointmentLoading(false);
      setLoading(false);
    } finally {
      setAppointmentLoading(false);
      setLoading(false);
    }
  }

  useEffect(() => {
    setIsFocused(!isFocused);
    setPageAppointment(1);
  }, [isFocused_]);

  useEffect(() => {
    getAppointmentInfo();
  }, [pageAppointment, isFocused_, currentTab]);

  const changeTab = (value) => {
    setAppointmentList([]);
    setPageAppointment(1);
    setCurrentTab(value);
  };

  const getAppointmentInfoByID = async (id) => {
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
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ backgroundColor: colors.whiteColor, flex: 1, paddingVertical: hp(40) }}>
      <CommonHeader title={t('activity.appointments')} />

      <View style={{ padding: 17, flex: 1 }}>
        <Switch
          label1={t('activity.appointment1')}
          label2={t('activity.appointment2')}
          value={changeTab}
        />
        {loading ? (
          <FullPageLoading size="12" />
        ) : (
          <FlatList
            showsVerticalScrollIndicator={false}
            data={appointmentList}
            contentContainerStyle={{ gap: 15, paddingBottom: hp(100) }}
            refreshing={false}
            onEndReached={loadMoreAppointment}
            ListEmptyComponent={
              <View style={{ height: hp(600) }}>
                <EmptyList title={t('activity.empty_list')} />
              </View>
            }
            onRefresh={() => {
              setPageAppointment(1);
              getAppointmentInfo();
            }}
            renderItem={({ item }) => {
              return (
                <QueryDetailBox
                  onPerscriptionTap={() => {
                    dispatch(setAppointmentDetails(item));
                    if (item?.type === 'specialty') {
                      navigate('AppointmentDetails');
                    } else {
                      navigate('AppointmentDetailsConsultas');
                    }
                  }}
                  onTap={async () => {
                    if (item?.status === 'pending' || item?.status === 'assigned') {
                      await getAppointmentInfoByID(userData?.active_appointment_id);
                      return;
                    }
                    dispatch(setAppointmentDetails(item));
                    if (item?.type === 'specialty') {
                      navigate('AppointmentDetails');
                    } else {
                      navigate('AppointmentDetailsConsultas');
                    }
                  }}
                  onRateTap={() =>
                    navigate('FeedBackScreen', {
                      appointmentId: item?.id,
                      navigateTo: null,
                    })
                  }
                  ratingValue={item.rating}
                  dataObject={{
                    id: item?.id,
                    prescriptions: item?.prescriptions,
                    consultName: item?.doctor?.specialties[0].name,
                    rating: item?.rating,
                    amount: item.cost,
                    doctorName: item?.doctor?.full_name,
                    appointmentDate: dayjs(item?.appointment_date_two).format('DD/MM/YY'),
                    status: item?.status,
                    appointmentTime: dayjs(item?.appointment_hour, 'h:mm a').format('H:mm A'),
                  }}
                  showLike
                />
              );
            }}
            ListFooterComponent={() => {
              if (!appointmentLoading) {return null;}
              return <CompanyItemPlaceholder />;
            }}
          />
        )}
      </View>
    </View>
  );
}
