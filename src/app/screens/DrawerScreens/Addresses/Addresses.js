import { FlatList, SafeAreaView, StyleSheet, View } from 'react-native';
import React, { useEffect, useState } from 'react';
// Utils
import { colors, font, hp, wp } from '../../../utils';
// Components
import { AddressContainer, CommonHeader, EmptyList, PrimaryButton } from '../../../components';
// routes
import { navigate } from '../../../navigation/RouterServices';
import { useTranslation } from 'react-i18next';
import { AddAddress, GetAddresses } from '../../../services/ScreenAPI/AddressAPI';
import { useDispatch, useSelector } from 'react-redux';
import CompanyItemPlaceholder from '../../../components/Loders/CompanyItemPlaceholder';
import { useIsFocused } from '@react-navigation/native';
import { setDefaultAddress } from '../../../redux/LoginSignup/LoginSignupSlice';
import { notify } from '../../../utils/notifications';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';

export default function Addresses() {
  const isFocused = useIsFocused();
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { token } = useSelector((store) => store.loginSignupReducer);
  const [addressArray, setAddressArray] = useState([]);
  const [zipCode, setZipCode] = useState('');
  const [loading, setLoading] = useState(false);

  // Get the all address of the user
  async function GetAllAddresses() {
    setLoading(true);
    try {
      const res = await GetAddresses({ token });

      setAddressArray(res?.data?.user?.addresses);
      setLoading(false);
    } catch (error) {
      firebase.crashlytics().log('Addresses GetAllAddresses() error');
      firebase.crashlytics().recordError(error);
    } finally {
      setLoading(false);
    }
  }

  // Update the default Address
  async function UpdateDefaultAddress(values) {
    setLoading(true);
    try {
      await AddAddress({
        id: values?.id,
        type: values?.type || '',
        address: values?.street_one || ' ',
        reference: values?.street_two || '',
        city: values?.city,
        state: values?.state,
        country: values?.country,
        defaultAddress: true,
        token,
      })
        .then((res) => {
          GetAllAddresses();
          notify({ title: t('address.success_update_default_address'), type: 'success' });
          dispatch(setDefaultAddress(values));
        })
        .catch((err) => {
          firebase.crashlytics().log('Addresses AddAddress() error');
          firebase.crashlytics().recordError(err);
        });
    } catch (error) {
      firebase.crashlytics().log('updated default address failed');
      firebase.crashlytics().recordError(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    GetAllAddresses();
  }, [isFocused]);

  const renderAddress = () => {
    if (addressArray.length > 0) {
      return (
        <>
          <FlatList
            data={addressArray}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingTop: 20 }}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item, index }) => {
              if (item.zip == null) {
                setZipCode(' ');
              }

              const fullAddress = `${item?.street_one}, ${item.house}, ${item.city}, ${item.state}, ${item.country}, ${zipCode}`;
              return (
                <AddressContainer
                  name={item.type}
                  address={fullAddress}
                  defaultAddress={item?.is_default === 1}
                  onEditPress={() => {
                    navigate('NewAddressDetails', {
                      fullAddress: {
                        type: item?.type,
                        reference: item?.street_two,
                        address: item?.street_one,
                        houseNum: item?.house,
                        city: item?.city,
                        state: item?.state,
                        id: item?.id,
                        country: item?.country,
                        latitude: JSON.parse(item?.latitude),
                        longitude: JSON.parse(item?.longitude),
                        isDefault: item?.is_default === 1,
                      },
                    });
                  }}
                  onPress={() => {
                    UpdateDefaultAddress(item);
                  }}
                  showDefaultIcon
                />
              );
            }}
          />
          <View
            style={{
              paddingBottom: 45,
            }}
          >
            <PrimaryButton
              title={
                Array.isArray(addressArray) && addressArray.length > 0
                  ? t('primary_Button.add_other_address')
                  : t('primary_Button.add_new_address')
              }
              textStyles={{ ...font(400, 14) }}
              onPress={() => navigate('AddNewAddresses')}
            />
          </View>
        </>
      );
    } else {
      return (
        <>
          <EmptyList title={t('address.no_address')} />
          <View style={{ paddingVertical: hp(50) }}>
            <PrimaryButton
              title={t('primary_Button.add_new_address')}
              textStyles={{ ...font(400, 14) }}
              onPress={() => navigate('AddNewAddresses')}
            />
          </View>
        </>
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <CommonHeader title={t('address.my_address')} />
      <View style={styles.mainContainer}>
        {loading ? (
          <>
            <CompanyItemPlaceholder />
            <CompanyItemPlaceholder />
            <CompanyItemPlaceholder />
            <CompanyItemPlaceholder />
            <CompanyItemPlaceholder />
            <CompanyItemPlaceholder />
          </>
        ) : renderAddress()}
      </View>
    </SafeAreaView >
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.whiteColor, paddingTop: hp(40) },
  mainContainer: { flex: 1, paddingHorizontal: wp(16), marginBottom: hp(36) },
});
