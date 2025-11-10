import {
  StyleSheet,
  Text,
  View,
  Image,
  SafeAreaView,
  ImageBackground,
  FlatList,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView } from 'react-native-virtualized-view';
import { useDispatch, useSelector } from 'react-redux';

import CommonHeader from '../../components/CommonHeader';
import CompanyItemPlaceholder from '../../components/Loders/CompanyItemPlaceholder';
import { EmptyList, PrimaryButton, UserDetailBox } from '../../components';
import LoadingModal from '../../components/Loders/LoadingModal';
// assets
import { EasyMdIdBackground, ErrorItem } from '../../../assets/image';
// utils
import { colors, hp, font, pixel } from '../../utils';
// services
import { GetPersonalInfo } from '../../services/ScreenAPI/PersonalInfoAPI';
import { GetBeneficiary } from '../../services/ScreenAPI/PlansAPI';
// redux
import { setCredit, setUserData } from '../../redux/LoginSignup/LoginSignupSlice';
// routes
import { navigate } from '../../navigation/RouterServices';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';

export default function EasyMdId({}) {
  const { t } = useTranslation();
  const { userData, token } = useSelector((store) => store.loginSignupReducer);
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [beneficiarylist, setBeneficiaryList] = useState([]);
  const [freeBeneficiary, setFreeBeneficiary] = useState(0);

  const userPlanHeading = userData?.active_plan?.type == 'owned' ? t('easyMdId.primary_holder') : t('easyMdId.beneficiary');

  async function getAllBeneficiary() {
    setLoading(true);
    try {
      const res = await GetBeneficiary({ token });
      setBeneficiaryList(res?.data?.beneficiaries);
      setFreeBeneficiary(res?.data?.allowed);
    } catch (error) {
      firebase.crashlytics().log('EasyMdId getAllBeneficiary() error');
      firebase.crashlytics().recordError(error);
    } finally {
      setLoading(false);
    }
  }

  async function GetInfo() {
    try {
      setLoading(true);
      const response = await GetPersonalInfo({ token });
      await Promise.all([
        dispatch(setUserData(response?.data?.user)),
        dispatch(setCredit(response?.data?.credits)),
      ]);
    } catch (error) {
      firebase.crashlytics().log('EasyMdId GetInfo() error');
      firebase.crashlytics().recordError(error);
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    GetInfo();
    getAllBeneficiary();
  }, []);
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.backgroundColor, paddingTop: hp(40) }}>
      <CommonHeader title={t('easyMdId.id')} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={{ paddingHorizontal: 20, gap: 16, paddingBottom: 100 }}>
          <View style={{ alignItems: 'center', marginTop: hp(50) }}>
            <Image
              source={userData?.avatar ? { uri: userData?.avatar } : ErrorItem}
              style={styles.image}
            />
            <ImageBackground
              source={EasyMdIdBackground}
              style={styles.linearGradientStyles}
              resizeMode="cover"
            >
              <Text style={{ ...font(600, 20, colors.whiteColor) }}>{userData?.full_name}</Text>
              <Text style={{ ...font(400, 14, colors.whiteColor) }}>
                {userData?.active_plan ? userPlanHeading : null}
              </Text>
              <Text style={{ ...font(400, 14, colors.whiteColor) }}>
                EasyMD ID: {userData?.easymd_id}
              </Text>
              {userData?.active_plan || userData?.company ? (
                <View style={styles.fadeContainer}>
                  {userData?.active_plan ? (
                    <View style={styles.rowContainer}>
                      <Text style={{ ...font(600, 14, colors.whiteColor) }}>{t('easyMdId.plan_type')}</Text>
                      <Text style={{ ...font(400, 14, colors.whiteColor) }}>
                        {userData?.active_plan?.name}
                      </Text>
                    </View>
                  ) : null}
                  {userData?.company ? (
                    <View style={styles.rowContainer}>
                      <Text style={{ ...font(600, 14, colors.whiteColor) }}>{t('easyMdId.company')}</Text>
                      <Text style={{ ...font(400, 14, colors.whiteColor) }}>
                        {userData?.company?.name}
                      </Text>
                    </View>
                  ) : null}
                </View>
              ) : (
                <View style={{ height: hp(100) }} />
              )}
            </ImageBackground>
          </View>
          <Text style={{ ...font(600, 16, colors.primaryColor1) }}>{t('easyMdId.my_beneficiaries')}</Text>

          {loading ? (
            <CompanyItemPlaceholder />
          ) : Array.isArray(beneficiarylist) && beneficiarylist.length > 0 ? (
            <FlatList
              data={beneficiarylist}
              style={{ gap: hp(20) }}
              renderItem={({ item }) => {
                const fullname = `${item.first_name} ${item.last_name}`;
                return (
                  <UserDetailBox
                    showDeleteIcon={false}
                    userName={fullname}
                    imageSource={item?.avatar}
                    id={item?.id}
                  />
                );
              }}
              keyExtractor={(item) => item.id}
            />
          ) : (
            <EmptyList title={t('easyMdId.no_beneficiaries')} />
          )}

          <PrimaryButton
            textStyles={{ ...font(400, 16) }}
            title={
              freeBeneficiary != 0 ? t('easyMdId.add_beneficiary') : t('easyMdId.add_extra_beneficiary')
            }
            onPress={() => navigate('Plans')}
          />
        </View>
      </ScrollView>
      <LoadingModal visible={loading} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  image: {
    height: pixel(123),
    width: pixel(123),
    borderRadius: pixel(123),
    borderWidth: 2,
    borderColor: colors.whiteColor,
    zIndex: 100,
    shadowColor: 'rgba(132, 137, 140, 0.25)',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 1,
    shadowRadius: 4,
  },
  linearGradientStyles: {
    borderRadius: 12,
    alignItems: 'center',
    gap: 8,
    width: '100%',
    overflow: 'hidden',
    marginTop: hp(-50),
    minHeight: pixel(300),
    justifyContent: 'flex-end',
  },
  fadeContainer: {
    padding: 12,
    margin: 18,
    gap: 12,
    backgroundColor: 'rgba(228, 236, 242, 0.3)',
    width: '85%',
    borderRadius: 12,
  },
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  boxContaner: {
    width: '100%',
    backgroundColor: colors.boxColor,
    flexDirection: 'row',
    padding: 15,
    borderRadius: 10,
    gap: 10,
  },
  imageContainer: { height: 64, width: 64, backgroundColor: 'gray', borderRadius: 10 },
  secondBoxStyle: { flex: 1, backgroundColor: colors.boxColor, gap: 15 },
  nameBoxContanerStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 5,
  },
  nameTextStyle: {
    ...font(600, 14, colors.primaryColor1),
    width: '70%',
  },
  descBoxStyle: { flexDirection: 'row', justifyContent: 'space-between', gap: 5 },
  descTextStyle: { ...font(400, 12, colors.descriptionColor), width: '70%' },
});
