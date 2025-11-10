import React, { useState } from 'react';
import { Image, StyleSheet, View, Text, FlatList } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { useSelector } from 'react-redux';
import RNFS from 'react-native-fs';
import Share from 'react-native-share';
import { colors, hp, pixel, font, wp } from '../../utils';
import { CommonHeader, EmptyList } from '../../components';
import { ErrorItem } from '../../../assets/image';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import { ScrollView } from 'react-native-virtualized-view';
import { useTranslation } from 'react-i18next';
import { ShareIcon } from '../../../assets/icons';
import Perscription from './Perscription';
import { appDirectory, createAppDirectory } from '../../utils/fileReadWrite';
import { Api } from '../../services/api-end-point';
import { BASE_URL } from '@env';
import { firebase } from '@react-native-firebase/crashlytics';
import AutoHeightWebView from 'react-native-autoheight-webview';

dayjs.extend(customParseFormat);
dayjs.extend(localizedFormat);

function AppointmentDetailsConsultas() {
  const { t, i18n } = useTranslation();
  dayjs.locale(i18n.language);
  const { token } = useSelector((store) => store.loginSignupReducer);
  const { appointmentDetails } = useSelector((store) => store.userAppointmentReducer);
  const [pdfUri, setPdfUri] = useState(null);
  const [, setPdfLoading] = useState(false);
  const doctorSpecialties = appointmentDetails?.doctor?.specialties;
  const prescriptions = appointmentDetails?.prescriptions;
  const [currentTab, setCurrentTab] = useState('1');

  async function getPdfFilePrescriptionDetails(id) {
    try {
      if (!pdfUri) {
        setPdfLoading(true);
        await createAppDirectory();
        const path = `${appDirectory}/prescription-${id.toString().padStart(6, '0')}.pdf`;
        try {
          const downloadOptions = {
            fromUrl: `${BASE_URL}${Api.GET_PRESCRIPTION_API}/${id}/export`,
            toFile: `${path}`,
            headers: {
              Accept: 'application/json',
              Authorization: `Bearer ${token}`,
            },
          };
          await Promise.all([RNFS.downloadFile(downloadOptions)]);
          setPdfUri({ url: `file://${path}` });
          await Share.open({ url: `file://${path}` });
        } catch (error) {
          firebase.crashlytics().log('Error saving PDF');
          firebase.crashlytics().recordError(error);
        } finally {
          setPdfLoading(false);
        }
      } else {
        await Share.open(pdfUri);
      }
    } catch (e) {
      firebase.crashlytics().log('getPdfFilePrescriptionDetails root error');
      firebase.crashlytics().recordError(e);
    }
  }

  const changeTab = (value) => {
    setCurrentTab(value);
  };

  return (
    <View style={styles.container}>
      <CommonHeader title={'Tu Receta'} rightIcon={prescriptions.length && (
        <TouchableOpacity onPress={() => getPdfFilePrescriptionDetails(prescriptions[0]?.id)}>
          <ShareIcon />
        </TouchableOpacity>
      )} />
      <ScrollView contentContainerStyle={{ display: 'flex', paddingHorizontal: 15 }}>
        {appointmentDetails?.doctor && (
          <View style={styles.doctorContainer}>
            <View style={styles.doctorDetailsContainer}>
              <View style={styles.doctorInfoContainer}>
                <Image
                  source={
                    appointmentDetails?.doctor?.avatar
                      ? { uri: appointmentDetails?.doctor?.avatar }
                      : ErrorItem
                  }
                  style={styles.avatar}
                />
                <View style={styles.doctorInfo}>
                  <Text style={styles.doctorName} numberOfLines={1}>
                    {appointmentDetails?.doctor?.full_name}
                  </Text>
                  {Array.isArray(doctorSpecialties) && doctorSpecialties.length >= 1 ? (
                    <View style={{ flexWrap: 'wrap', flexDirection: 'row', gap: pixel(5) }}>
                      {doctorSpecialties.map((item, index) => (
                        <Text key={item?.id} style={styles.doctorDescription} numberOfLines={1}>
                          {item?.name} {index === doctorSpecialties.length - 1 ? '' : ', '}
                        </Text>
                      ))}
                    </View>
                  ) : null}
                  <Text style={{
                    ...font(400, 12, colors.descriptionColor),
                  }}>
                    {t('prescription.register_number')}{' '}{appointmentDetails.doctor.license_number}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        )}
        <View>
          <View style={[styles.hDate, { marginTop: 15 }]}>
            <Text style={{
              backgroundColor: colors.backgroundColor,
              ...font(600, 14, colors.primaryColor1),
            }}>
              {t('prescription.date_time_rewind')}
            </Text>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <View style={{
                backgroundColor: colors.boxColor,
                borderRadius: 25,
                paddingHorizontal: 10,
                paddingVertical: 6,
              }}>
                <Text style={styles.dateItem}>
                  {dayjs(appointmentDetails?.appointment_date_two, 'YYYY-MM-DD').locale(i18n.language).format('DD [de] MMMM')}
                </Text>
              </View>
              <View style={{
                backgroundColor: colors.boxColor,
                borderRadius: 25,
                paddingHorizontal: 10,
                paddingVertical: 6,
              }}>
                <Text style={styles.dateItem}>{appointmentDetails?.appointment_hour}</Text>
              </View>
            </View>
          </View>
          <View style={styles.hDate}>
            <Text style={{ backgroundColor: colors.backgroundColor, ...font(600, 14, colors.primaryColor1) }}>
              {t('prescription.modality')}
            </Text>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <View style={{
                backgroundColor: colors.boxColor,
                borderRadius: 25,
                paddingHorizontal: 10,
                paddingVertical: 6,
              }}>
                <Text style={styles.dateItem}>
                  {appointmentDetails?.channel === 'call' ? t('prescription.video_call') : t('prescription.chat')}
                </Text>
              </View>
            </View>
          </View>
          <Text style={{ backgroundColor: colors.backgroundColor, ...font(600, 14, colors.primaryColor1) }}>
            {t('prescription.diagnosis')}
          </Text>
          <View style={styles.boxMarginStyle}>
            <View
              style={{
                display: 'flex',
              }}
            >
              <View style={{ flex: 1 }}>
                <AutoHeightWebView
                  style={{ width: '100%', marginTop: 5 }}
                  startInLoadingState={true}
                  androidLayerType={'hardware'}
                  source={{
                    html: `
                    <html>
                      <head>
                        <meta name="viewport" content="width=device-width, initial-scale=0.5, maximum-scale=5.0, minimum-scale=0.7, user-scalable=yes">
                        <style>body{background-color:${colors.backgroundColor};}span{background-color:${colors.backgroundColor}!important;color:#fff!important}</style>
                      </head>
                      <body>
                        <div style="font-size: 14px; color: ${colors.descriptionColor}; width: 70%;">
                          ${appointmentDetails?.diagnosis}
                        </div>
                      </body>
                    </html>
                  `,
                  }}
                  scalesPageToFit={false}
                />
              </View>
            </View>
          </View>
        </View>
        <View style={styles.recommend}>
          <Text style={styles.recommendText}>
            {t('prescription.recomendations')}
          </Text>
          <View style={styles.tabStyle}>
            <View style={styles.box}>
              <View style={[styles.radioButton, currentTab === '1' && styles.selectedRadioButton]}>
                <TouchableOpacity
                  onPress={() => changeTab('1')}
                >
                  <Text style={styles.radioButtonText}>{t('prescription.medication')}</Text>
                </TouchableOpacity>
              </View>
              <View style={[
                styles.radioButton,
                currentTab === '2' && styles.selectedRadioButton,
              ]}>
                <TouchableOpacity
                  onPress={() => changeTab('2')}
                >
                  <Text style={styles.radioButtonText}>{t('prescription.exams')}</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
          <FlatList
            showsVerticalScrollIndicator={false}
            data={prescriptions}
            contentContainerStyle={{ gap: 15, paddingBottom: hp(100) }}
            refreshing={false}
            ListEmptyComponent={
              <View style={{ display: 'flex', alignItems: 'center' }}>
                <EmptyList title={t('activity.empty_list')} />
              </View>
            }
            renderItem={({ item }) => <Perscription appointmentPrescription={item} currentTab={currentTab} />}
          />
        </View>
        <View style={styles.signature}>
          <Image width={100} height={70} source={{ uri: appointmentDetails?.doctor?.signature }} />
        </View>
        <View
          style={{
            alignItems: 'center',
            borderTopColor: 'rgba(93, 108, 112, 0.5)',
            borderTopWidth: 1.5,
          }}
        >
          <Text style={{ ...font(600, 14) }}>Firma del doctor</Text>
          <Text style={{ ...font(400, 12, colors.descriptionColor) }}>
            {t('prescription.register')}. {appointmentDetails?.appointment?.doctor?.license_number}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

export default AppointmentDetailsConsultas;

const styles = StyleSheet.create({
  buttonStyles: {
    backgroundColor: colors.mainColor,
    borderColor: colors.mainColor,
    borderWidth: 0.5,
    borderRadius: 10,
    height: hp(45),
    width: wp(328),
  },
  textStyles: {
    ...font(400, 16, colors.primaryColor1),
  },
  container: {
    position: 'relative',
    flex: 1,
    backgroundColor: colors.backgroundColor,
    paddingTop: hp(47),
  },
  doctorContainer: {
    paddingVertical: 8,
    backgroundColor: colors.boxColor,
    borderRadius: 10,
    paddingHorizontal: 15,
    marginTop: 10,
  },
  doctorDetailsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  avatar: {
    shadowColor: '#84898C',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 4,
    width: pixel(60),
    height: pixel(60),
    borderRadius: pixel(48),
    borderWidth: 1,
    borderColor: colors.backgroundColor,
    backgroundColor: colors.descriptionColor,
  },
  doctorInfoContainer: {
    flexDirection: 'row',
  },
  doctorInfo: {
    marginLeft: wp(10),
    gap: 5,
  },
  doctorName: {
    ...font(600, 16, colors.primaryColor1),
    marginBottom: 5,
  },
  doctorDescription: {
    ...font(400, 14, colors.descriptionColor),
  },
  title: {
    ...font(600, 16, colors.primaryColor1),
    marginVertical: 10,
  },
  boxMargin: {
    marginVertical: hp(7),
    gap: 5,
  },
  description: {
    ...font(400, 14, colors.descriptionColor),
    paddingTop: pixel(4),
    borderRadius: 12,
  },
  hDate: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  dateItem: {
    ...font(400, 14, colors.descriptionColor),
  },
  recommend: {
    width: '100%',
    marginVertical: hp(30),
  },
  recommendText: { ...font(600, 16, colors.primaryColor1), textAlign: 'center', margin: 20 },
  tabStyle: {
    width: '100%',
    marginBottom: 15,
  },
  box: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: colors.textInputColor,
    backgroundColor: colors.textInputColor,
    minHeight: hp(44),
    borderRadius: 10,
    justifyContent: 'space-between',
    padding: 2,
  },
  radioButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    // padding: 10,
    borderRadius: 10,
    paddingVertical: 5,
  },
  radioButtonText: {
    textAlign: 'center',
    ...font(400, 16, colors.primaryColor1),
  },
  selectedRadioButton: {
    backgroundColor: colors.mainColor,
    borderRadius: 10,
    margin: 2,
  },
  signature: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

