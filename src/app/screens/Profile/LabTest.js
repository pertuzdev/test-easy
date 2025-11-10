import { SafeAreaView, FlatList, View, Text, Image } from 'react-native';
import React, { useEffect, useState } from 'react';
import CommonHeader from '../../components/CommonHeader';
import { useTranslation } from 'react-i18next';
import { CartItem, EmptyList, PrimaryButton } from '../../components';
import { colors, dimens, font, hp, pixel, PremiumPlanData } from '../../utils';
import { setColor, setFullObject, setImageURl } from '../../redux/Dashboard/DashboardSlice';
import { useSelector } from 'react-redux';
import FullPageLoading from '../../components/Loders/FullPageLoading';
import { GetYourExams } from '../../services/ScreenAPI/PlansAPI';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';
import ModalComponent from '../../components/GenericModal/ModalComponent';
import { OopsIcon } from '../../../assets/icons';
import { navigate } from '../../navigation/RouterServices';
import { useDispatch } from 'react-redux';
import { PharmacyHeader } from '../../../assets/image';

export default function LabTest() {
  const { t } = useTranslation();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const { token } = useSelector((store) => store.loginSignupReducer);
  const dispatch = useDispatch();
  const itemsPharmacy = PremiumPlanData();

  async function getUserExams() {
    try {
      setLoading(true);
      const res = await GetYourExams({ token });
      const data = res?.data;
      if ('available' in data && data.available === false) {
        setShowModal(true);
      }
      setData(res?.data?.data);
    } catch (error) {
      firebase.crashlytics().log('LabTest getUserExams() error');
      firebase.crashlytics().recordError(error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  const handleDoctorListRefresh = () => {
    setRefreshing(true);
    getUserExams();
  };

  const navigateToLabs = () => {
    const item = itemsPharmacy.find((item) => item.screenName === 'LaboratoriesStart');
    const mapping = { color: colors.labColor, imageUrl: PharmacyHeader };
    const { color, imageUrl } = mapping;
    dispatch(setColor(color));
    dispatch(setImageURl(imageUrl));
    dispatch(setFullObject(item));
    navigate(item.screen, item);
  };

  useEffect(() => {
    getUserExams();
  }, []);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.whiteColor, paddingTop: hp(40) }}>
      <CommonHeader title={t('lab_test')} />
      <ModalComponent
        isVisible={showModal}
        onClose={() => { }}
        keyboardShouldPersistTaps={false}
      >
        <View style={{
          alignItems: 'center',
          justifyContent: 'center',
          padding: 20,
          backgroundColor: colors.whiteColor,
          borderRadius: 10,
          marginHorizontal: 20,
        }}>
          <Image
            source={OopsIcon}
            style={{ height: pixel(88), width: pixel(88) }}
          />
          <Text style={{
            ...font(600, 14, colors.primaryColor1),
          }}>
            {t('labs.total')}
          </Text>
          <Text style={{
            ...font(400, 14, colors.primaryColor1),
            textAlign: 'center',
            marginVertical: hp(10),
          }}>
            {t('labs.total_desc')}
          </Text>
          <PrimaryButton
            title={t('labs.add')}
            onPress={() => {
              setShowModal(false);
              navigateToLabs();
            }}
            buttonStyles={{ width: pixel(160), height: pixel(32) }}
          />
        </View>
      </ModalComponent>

      {loading ? (
        <FullPageLoading />
      ) : (
        <FlatList
          data={data}
          keyExtractor={(item, index) => index.toString()}
          showsVerticalScrollIndicator={false}
          numColumns={2}
          refreshing={refreshing}
          onRefresh={handleDoctorListRefresh}
          style={{ paddingVertical: 20 }}
          columnWrapperStyle={{
            justifyContent: 'space-between',
            padding: 20,
          }}
          ListEmptyComponent={
            <View style={{ flex: 1, height: dimens.height, marginTop: hp(-100) }}>
              <EmptyList title="tus exámenes no están disponibles" />
            </View>
          }
          renderItem={({ item, index }) => {
            return <CartItem item={item} key={index} />;
          }}
        />
      )}
    </SafeAreaView>
  );
}
