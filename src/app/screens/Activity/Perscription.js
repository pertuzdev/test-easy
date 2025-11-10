import { Dimensions, FlatList, StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useMemo, useState } from 'react';
import { hp, wp, pixel, colors, font } from '../../utils';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity } from 'react-native-gesture-handler';
import LoadingModal from '../../components/Loders/LoadingModal';
import { getPrescriptionData } from '../../services/ScreenAPI/AppointmentAPI';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';
import ProductSearch from '../Dashboard/CommonScreen/ProductSearch';
import { setIsVisible } from '../../redux/ProductSearch/ProductSearchSlice';

export default function Perscription({ appointmentPrescription, currentTab }) {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [searchLink, setSearchLink] = useState('');
  const [loading, setLoading] = useState(false);
  const [prescription, setPrescription] = useState();
  const medicationsData = useMemo(() => prescription?.medications, [prescription]);
  const examsData = useMemo(() => prescription?.exams, [prescription]);
  const { token } = useSelector((store) => store.loginSignupReducer);
  const medications = useMemo(() => Array.isArray(prescription?.medications) && prescription?.medications?.length > 0 && (currentTab === '1' || currentTab === 1), [prescription, currentTab]);
  const exams = useMemo(() => Array.isArray(prescription?.analyses) && prescription?.analyses.length > 0 && (currentTab === '2' || currentTab === 2), [prescription, currentTab]);

  useEffect(() => {
    !prescription && getAppointmentPrescription(appointmentPrescription?.id);
  }, [prescription]);

  async function getAppointmentPrescription(id) {
    try {
      setLoading(true);
      const response = await getPrescriptionData({
        token,
        id: id,
      });
      setPrescription(response?.data?.data);
    } catch (e) {
      firebase.crashlytics().log('Prescription error');
      firebase.crashlytics().recordError(e);
    } finally {
      setLoading(false);
    }
  }

  function TitleBoxComponent({ title = '', description = '' }) {
    return (
      <View
        style={[
          styles.boxMarginStyle, {
            padding: 10,
            borderRadius: 10,
            backgroundColor: '#F5F6F7',
          }]}>
        <Text style={{ ...font(600, 14, colors.primaryColor1) }}>{title}</Text>
        <Text style={styles.decsTextStyle}>{description}</Text>
      </View>
    );
  }

  function PrescriptionMedications({ title, data }) {
    return (
      <View style={styles.boxMarginStyle}>
        <View style={{ display: 'flex' }}>
          <FlatList
            data={data}
            renderItem={({ item }) => {
              return (
                <View
                  style={styles.container}
                >
                  <View
                    style={styles.textContainer}
                  >
                    <Text
                      style={{
                        ...font(600, 14, colors.primaryColor1),
                        marginBottom: 5,
                      }}
                    >
                      {item?.name ?? ''}
                    </Text>
                    <View style={{ display: 'flex', flexDirection: 'row', gap: 5, flexWrap: 'wrap' }}>
                      <View style={{
                        backgroundColor: colors.boxColor,
                        borderRadius: 25,
                        paddingHorizontal: 10,
                        paddingVertical: 6,
                      }}>
                        <Text
                          style={{
                            color: '#5D6C70',
                          }}>
                          {item?.pivot?.strength + item?.pivot?.unit ?? ''}
                        </Text>
                      </View>
                      <View style={{
                        backgroundColor: colors.boxColor,
                        borderRadius: 25,
                        paddingHorizontal: 10,
                        paddingVertical: 6,
                      }}>
                        <Text style={{
                          color: '#5D6C70',
                        }}>
                          {item?.pivot?.dosage && item?.pivot?.duration ? `${t('prescription.every')} ${item?.pivot?.dosage} ${t('prescription.hours')}, ${t('prescription.for')} ${item?.pivot?.duration} ${t('prescription.days')}` : ''}
                        </Text>
                      </View>
                    </View>
                    {item?.pivot?.advice && (<Text style={{ color: '#5D6C70', margin: 5 }}>{item?.pivot?.advice ?? ''}</Text>)}
                  </View>
                  <TouchableOpacity
                    style={{
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: '#E4ECF2',
                      height: pixel(40),
                      width: pixel(43),
                      borderRadius: pixel(40),
                    }}
                    onPress={() => {
                      setSearchLink(item?.name);
                      dispatch(setIsVisible(true));
                    }}
                  >
                    <MaterialCommunityIcons name="magnify" color={colors.descriptionColor} size={pixel(25)} />
                  </TouchableOpacity>
                </View>
              );
            }}
          />
        </View>
      </View>
    );
  }

  function PrescriptionAnalysis({ title, data }) {
    return (
      <View style={styles.boxMarginStyle}>
        <View style={{ marginLeft: 10, marginTop: 10 }}>
          <FlatList
            data={data}
            renderItem={({ item }) => {
              return (
                <View style={styles.container}>
                  <View style={styles.textContainer}>
                    <Text
                      style={{
                        ...font(600, 14, colors.primaryColor1),
                        marginBottom: 5,
                      }}>
                      {item?.name ?? ''}
                    </Text>
                    <Text style={{ margin: 5 }}>{item?.pivot?.advice ?? ''}</Text>
                  </View>
                  <TouchableOpacity
                    style={{ borderRadius: 70, backgroundColor: '#E4ECF2', padding: 10, marginLeft: wp(90) }}
                    onPress={() => {
                      setSearchLink(item?.name);
                      dispatch(setIsVisible(true));
                    }}
                   />
                </View>
              );
            }}
          />
        </View>
      </View>
    );
  }

  return (
    <>
      <ProductSearch
        placeholder={t('dashboard.need_today')}
        searchBoxStyle={{ marginHorizontal: 20, height: 40, marginTop: 10 }}
        searchTextStyle={{ ...font(400, 16, colors.descriptionColor) }}
        showSearch={false}
        defaultSearch={searchLink}
      />
      <View style={{ flex: 1, paddingTop: hp(5), backgroundColor: colors.backgroundColor }}>
        <View style={styles.mainContainer}>
          <View style={{ display: 'flex', marginBottom: 15 }}>
            <View style={{ display: 'flex', flexWrap: 'wrap', flexDirection: 'row', gap: 5 }}>
              {prescription && (
                <View style={{ display: 'flex', flexDirection: 'column' }}>
                  {!prescription.notes &&
                    prescription?.medications?.length === 0 &&
                    prescription?.analyses?.length === 0 && (
                      <Text style={{ ...font(400, 12, colors.descriptionColor) }}>
                        {t('prescription.no_info')}
                      </Text>
                    )}

                  {medications && (
                    <PrescriptionMedications
                      data={medicationsData}
                    />
                  )}
                  {exams && (
                    <PrescriptionAnalysis data={examsData} />
                  )}
                  {prescription?.notes && (
                    <TitleBoxComponent title={t('prescription.general_notes')} description={prescription?.notes} />
                  )}
                </View>
              )}
            </View>

          </View>
        </View>
        <LoadingModal visible={loading} />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    display: 'flex',
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#80EEC2',
    borderRadius: 10,
    flexDirection: 'row',
    padding: 10,
    alignItems: 'center',
    justifyContent: 'space-between',
    width: Dimensions.get('window').width * 0.92,
  },
  textContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    width: wp(200),
  },
  boxMarginStyle: {
    display: 'flex',
    marginVertical: hp(7),
    gap: 5,
  },
  decsTextStyle: {
    ...font(400, 14, colors.descriptionColor),
    paddingTop: pixel(4),
    borderRadius: 12,
  },
  textStyleTitle: {
    ...font(400, 14, colors.descriptionColor),
    paddingTop: pixel(4),
    borderRadius: 12,
  },
  tileBoxStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  image: { height: pixel(60), width: pixel(60), borderRadius: pixel(60) },
  mainContainer: { marginBottom: 30 },
});
