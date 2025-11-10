import React, { useEffect, useState } from 'react';
import { ImageBackground, ScrollView, StyleSheet, Text, View } from 'react-native';
// utils
import { colors, hp, wp, font } from '../../../utils';
// components
import CommonHeader from '../../../components/CommonHeader';
import DoctorHeaderDetails from './SpecialistComponent/DoctorHeaderDetails';
import Map from '../../../components/GoogleMap/Map';
import { PrimaryButton } from '../../../components';
// assets
import { HomeHeaderBackground } from '../../../../assets/image';
// router
import { navigate } from '../../../navigation/RouterServices';
// redux
import { useDispatch, useSelector } from 'react-redux';
import { getDoctor } from '../../../services/ScreenAPI/AppointmentAPI';
import { useTranslation } from 'react-i18next';
import LoadingModal from '../../../components/Loders/LoadingModal';
import showAlert from '../../../components/ErrorPages/CommingSoom';
import { setSelectDoctor } from '../../../redux/Appointment/AppointmentSlice';
import { addFavouriteDoctor, removeFavouriteDoctor } from '../../../services/ScreenAPI/DoctorsAPI';
import { useIsFocused } from '@react-navigation/native';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';

function DoctorProfile() {
  const dispatch = useDispatch();
  const is_focused = useIsFocused();
  const { t } = useTranslation();
  const { token } = useSelector((store) => store.loginSignupReducer);
  const { doctorId } = useSelector((store) => store.userAppointmentReducer);
  const [doctor, setDoctor] = useState({});
  const [loadingDoctor, setLoadingDoctor] = useState(false);
  const [loading, setLoading] = useState(false);

  const getDoctorDetails = async ({ flag = true }) => {
    try {
      if (flag) {setLoading(true);}
      const response = await getDoctor({
        token,
        id: doctorId,
      });

      setDoctor(response?.data?.data);
    } catch (error) {
      firebase.crashlytics().log('DoctorProfile getDoctorDetails() failed');
      firebase.crashlytics().recordError(error);
      if (flag) {setLoading(false);}
    } finally {
      if (flag) {setLoading(false);}
    }
  };

  const LikedYourDoctor = async () => {
    setLoadingDoctor(true);
    try {
      await addFavouriteDoctor({ id: doctorId, token })
        .then((res) => {
          getDoctorDetails({ flag: false });
        })
        .catch((err) => {
          firebase.crashlytics().log('liked doctor api error');
          firebase.crashlytics().recordError(err);
        });
    } catch (error) {
      firebase.crashlytics().log('addFavouriteDoctor() error');
      firebase.crashlytics().recordError(error);
    } finally {
      setLoadingDoctor(false);
    }
  };
  const UnLikedYourDoctor = async () => {
    setLoadingDoctor(true);
    try {
      await removeFavouriteDoctor({ token, itemId: doctorId })
        .then((res) => {
          getDoctorDetails({ flag: false });
        })
        .catch((err) => {
          firebase.crashlytics().log('remove doctor api error');
          firebase.crashlytics().recordError(err);
        });
    } catch (error) {
      firebase.crashlytics().log('UnLikedYourDoctor error');
      firebase.crashlytics().recordError(error);
    } finally {
      setLoadingDoctor(false);
    }
  };

  useEffect(() => {
    getDoctorDetails({ flag: true });
  }, [is_focused]);

  return (
    <View style={styles.container}>
      <ImageBackground
        source={HomeHeaderBackground}
        style={styles.contanerStyleBox}
        resizeMode="cover"
      >
        <CommonHeader
          title={t('doctor.profile_specialist')}
          onIconTap={() => {
            showAlert();
          }}
        />
      </ImageBackground>

      <ScrollView contentContainerStyle={{ width: '100%' }} showsVerticalScrollIndicator={false}>
        <View style={styles.containerDoctorDetails}>
          <DoctorHeaderDetails
            doctor={doctor}
            loading={loadingDoctor}
            onLikePress={() => (doctor?.is_favorite ? UnLikedYourDoctor() : LikedYourDoctor())}
          />
          {doctor?.bio && (
            <View style={{ gap: 10, width: '100%', marginVertical: 20 }}>
              <Text style={{ ...font(600, 16, colors.primaryColor1) }}>
                {t('doctor.about_specialist')}
              </Text>
              <Text style={{ ...font(400, 14, colors.descriptionColor) }}>{doctor?.bio}</Text>
            </View>
          )}
          <View style={styles.wrapBox}>
            {doctor?.license_number && (
              <View style={styles.wrapTextBox}>
                <Text style={styles.innerTextStyleWrap}>
                  {t('doctor.registration')}: {doctor?.license_number}
                </Text>
              </View>
            )}
            {Array.isArray(doctor?.languages) && doctor?.languages.length && (
              <View style={styles.wrapTextBox}>
                <Text style={styles.innerTextStyleWrap}>{t('doctor.languages')}: </Text>
                {doctor?.languages.map((item) => (
                  <Text key={item?.id} style={styles.innerTextStyleWrap}>
                    {item?.name}{' '}
                  </Text>
                ))}
              </View>
            )}
          </View>
          {doctor?.office?.latitude && doctor?.office?.longitude && (
            <View style={{ height: 150, backgroundColor: colors.backgroundColor }}>
              <Map
                propAdd={{
                  latitude: doctor?.office?.latitude,
                  longitude: doctor?.office?.longitude,
                }}
                isDraggable={false}
                isEditable={false}
              />
            </View>
          )}
          {doctor?.office && (
            <View style={{ gap: 10, width: '100%', marginVertical: 20 }}>
              <Text style={{ ...font(600, 14, colors.primaryColor1) }}>
                {t('doctor.office_address')}
              </Text>
              <Text style={{ ...font(400, 14, colors.descriptionColor) }}>
                {doctor?.office?.address === undefined ? '' : doctor?.office?.address},{' '}
                {doctor?.office?.city === undefined ? '' : doctor?.office?.city},{' '}
                {doctor?.office?.state === undefined ? '' : doctor?.office?.state},{' '}
                {doctor?.office?.country === undefined ? '' : doctor?.office?.country}
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
      <View style={styles.bottomBoxStyle}>
        <PrimaryButton
          title={t('primary_Button.go_appointment')}
          buttonStyles={styles.buttonStyles}
          textStyles={styles.textStyles}
          onPress={() => {
            dispatch(setSelectDoctor(doctor));
            navigate('SchedulingCalender');
          }}
        />
      </View>
      <LoadingModal visible={loading} />
    </View>
  );
}

export default DoctorProfile;

const styles = StyleSheet.create({
  bottomBoxStyle: {
    height: hp(200),
    width: '100%',
    position: 'absolute',
    bottom: 0,
    right: 0,
    left: 0,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 18,
    elevation: 10,
    backgroundColor: colors.backgroundColor,
    alignItems: 'center',
  },
  innerTextStyleWrap: { ...font(400, 13, colors.descriptionColor) },
  wrapTextBox: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginRight: 15,
    marginBottom: 5,
    backgroundColor: colors.textInputColor,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  containerDoctorDetails: {
    width: '100%',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: hp(300),
    backgroundColor: colors.backgroundColor,
  },
  wrapBox: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    marginBottom: 10,
  },
  container: { flex: 1, alignItems: 'center', backgroundColor: colors.backgroundColor },
  contanerStyleBox: {
    height: hp(110),
    width: '100%',
    backgroundColor: colors.transparentColor,
    borderBottomRightRadius: 20,
    borderBottomLeftRadius: 20,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  buttonStyles: {
    backgroundColor: colors.mainColor,
    borderColor: colors.mainColor,
    borderWidth: 0.5,
    borderRadius: 10,
    height: hp(40),
    width: wp(328),
    marginTop: hp(15),
  },
  textStyles: {
    ...font(400, 14, colors.primaryColor1),
  },
  appoitmentContainer: {
    backgroundColor: colors.clinicasMainColor,
    width: '100%',
    paddingHorizontal: wp(17),
    paddingVertical: 10,
    paddingTop: hp(30),
    marginTop: hp(-15),
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: -10,
  },
  text: {
    ...font(600, 14, colors.primaryColor1),
    marginTop: -2,
  },
});
