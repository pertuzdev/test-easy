import React, { useEffect, useState } from 'react';
import { FlatList, View } from 'react-native';
// Components
import { CommonHeader, DoctorDetailsBox, EmptyList, PrimaryButton, Switch } from '../../components';
import ServiceDetailBox from '../../components/detailBox/ServiceDetailBox';
// utils
import { colors, font, hp } from '../../utils';
import { useTranslation } from 'react-i18next';
import useApi from '../../services/ScreenAPI/useApi';
import { useDispatch, useSelector } from 'react-redux';
import { FavouriteDoctors } from '../../services/ScreenAPI/DoctorsAPI';
import FullPageLoading from '../../components/Loders/FullPageLoading';
import { useIsFocused } from '@react-navigation/native';
import { setDoctorId } from '../../redux/Appointment/AppointmentSlice';
import { navigate } from '../../navigation/RouterServices';
import { setSelectItem } from '../../redux/Cart/CartSlice';
import { setFullObject } from '../../redux/Dashboard/DashboardSlice';
import { AgendaSpectialist } from '../../../assets/image';
import { EspecialistasLoading, EspecialistasLottie } from '../../../assets';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';
import NoDefaultAddress from '../Dashboard/CommonScreen/NoDefaultAddress';

export default function Favourites() {
  const [currentTab, setCurrentTab] = useState(1);
  const isFocused_ = useIsFocused();
  const [doctorList, setDoctorList] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [isFocused, setIsFocused] = useState(true);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { userData, token } = useSelector((store) => store.loginSignupReducer);
  const { data: favoriteProduct, error } = useApi(
    `favorites?external_id==${userData?.external_id}&email=${encodeURIComponent(userData?.email)}`,
    isFocused
  );
  async function getFavouriteDoctorList() {
    setLoading(true);
    try {
      const response = await FavouriteDoctors({ token });
      setDoctorList(response?.data?.data);
    } catch (error) {
      firebase.crashlytics().log('getFavouriteDoctorList() error');
      firebase.crashlytics().recordError(error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }
  const handleDoctorListRefresh = () => {
    setRefreshing(true);
    getFavouriteDoctorList();
  };
  const handleOrderListRefresh = () => {
    setRefreshing(true);
    setIsFocused(!isFocused);
    setRefreshing(false);
  };

  useEffect(() => {
    getFavouriteDoctorList();
    setIsFocused(!isFocused);
  }, [isFocused_]);

  const renderTabOne = () => {
    if (loading) {
      return <FullPageLoading size="12" />;
    } else if (error === 'NDF010') {
      return (
        <>
          <EmptyList
            title={t('address.register_address')}
          />
          <View style={{ paddingVertical: hp(60) }}>
            <PrimaryButton
              title={t('primary_Button.go_to_address')}
              textStyles={{ ...font(400, 14) }}
              onPress={() => navigate('Addresses')}
            />
          </View>
        </>
      );
    } else if (Array.isArray(doctorList) && doctorList.length < 1) {
      return <EmptyList title="Todavía no tienes favoritos" />;
    } else {
      return (
        <FlatList
          showsVerticalScrollIndicator={false}
          data={doctorList}
          refreshing={refreshing}
          onRefresh={handleDoctorListRefresh}
          contentContainerStyle={{ gap: 15, paddingBottom: hp(100), paddingTop: hp(24) }}
          renderItem={({ item }) => {
            return (
              <DoctorDetailsBox
                ratingValue={item.rating}
                dataObject={item}
                showLike
                liked
                onTap={() => {
                  Promise.all(
                    dispatch(setDoctorId(item.id)),

                    navigate('DoctorProfile')
                  );
                }}
              />
            );
          }}
        />
      );
    }
  };

  const renderTabTwo = () => {
    if (loading) {
      return <FullPageLoading size="12" />;
    } else if (error === 'NDF010') {
      return (
        <>
          <EmptyList
            title={t('address.register_address')}
          />
          <View style={{ paddingVertical: hp(60) }}>
            <PrimaryButton
              title={t('primary_Button.go_to_address')}
              textStyles={{ ...font(400, 14) }}
              onPress={() => navigate('Addresses')}
            />
          </View>
        </>
      );
    } else if (Array.isArray(favoriteProduct) && favoriteProduct.length < 1) {
      return <EmptyList title="Todavía no tienes favoritos" />;
    } else {
      return (
        <FlatList
          showsVerticalScrollIndicator={false}
          data={favoriteProduct}
          refreshing={refreshing}
          onRefresh={handleOrderListRefresh}
          contentContainerStyle={{ gap: 15, paddingBottom: 100 }}
          renderItem={({ item }) => {
            return (
              <ServiceDetailBox
                ratingValue={item.rating}
                dataObject={{
                  productName: item?.name,
                  price: userData?.active_plan ? item?.price : item?.price_regular,
                  companyName: item?.company?.type_label,
                  imageSource: item?.photo[0]?.original_url,
                }}
                liked={item.liked}
                onTap={() => {
                  dispatch(setSelectItem({ ...item, quantity: 1 }));
                  navigate('ProductItem');
                }}
              />
            );
          }}
        />
      );
    }
  };

  return (
    <View style={{ backgroundColor: colors.whiteColor, flex: 1, paddingTop: hp(40) }}>
      <CommonHeader title={t('favorite.favorites')} />

      <View style={{ padding: 17, flex: 1, paddingVertical: hp(36) }}>
        <Switch
          label1={t('favorite.expert')}
          label2={t('favorite.services')}
          value={(value) => setCurrentTab(value)}
        />

        {currentTab == 1 ? (
          renderTabOne()
        ) : null}
        {currentTab == 2 ? (
          renderTabTwo()
        ) : null}
      </View>
    </View>
  );
}
