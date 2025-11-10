import { ImageBackground, StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import {
  AddressContainer,
  CloseIconCircle,
  PaymentInvoiceSummary,
  PrimaryButton,
} from '../../components';
import { useSelector } from 'react-redux';
import { ScrollView } from 'react-native-virtualized-view';
import { ErrorItem, EspecialistBackground } from '../../../assets/image';
import { colors, hp, pixel, wp, font } from '../../utils';
import { goBack } from '../../navigation/RouterServices';
import AtmDetailsCard from '../../components/PaymentComponent/AtmDetailsCard';
import Map from '../../components/GoogleMap/Map';
import { getAppointmentDetails } from '../../services/ScreenAPI/AppointmentAPI';
import { transactionDetails as getTransactionDetails } from '../../services/ScreenAPI/PaymentAPI';
import { supportContactUrl } from '../../services/supportContact';
import getSymbolFromCurrency from 'currency-symbol-map';
import ServiceDetails from './ServiceDetails';
import { firebase } from '@react-native-firebase/crashlytics';

dayjs.extend(customParseFormat);
dayjs.extend(localizedFormat);

export default function AppointmentDetails() {
  const { t, i18n } = useTranslation();
  dayjs.locale(i18n.language);
  const { appointmentDetails } = useSelector((store) => store.userAppointmentReducer);
  const { token } = useSelector((store) => store.loginSignupReducer);
  const [transaction, setTransaction] = useState();
  const [transactionDetails, setTransactionDetails] = useState();
  const [doctorSpecialties] = useState(appointmentDetails?.doctor?.specialties);
  const [addressDetails] = useState(
    appointmentDetails?.doctor?.office?.address + ' ' + appointmentDetails?.doctor?.office?.city + ' ' +
    appointmentDetails?.doctor?.office?.state + ' ' + appointmentDetails?.doctor?.office?.country);
  const [lat_long] = useState({
    lat: appointmentDetails?.doctor?.office?.latitude,
    long: appointmentDetails?.doctor?.office?.longitude,
  });
  const [channel] = useState(appointmentDetails?.channel);

  const getItemDescription = (channel) => {
    if (channel === 'call') {return t('appointment.call');}
    if (channel === 'in_person') {return t('appointment.in_person');}
    return t('appointment.chat');
  };

  const [itemDescription] = useState('(' + getItemDescription(channel) + ')');

  useEffect(() => {
    async function appointmentTransactionDetails() {
      try {
        const appointment = await getAppointmentDetails({ token, appointment_id: appointmentDetails?.id });
        setTransaction(appointment?.data?.data?.transactions[0]);
        if (appointment?.data?.data?.transactions[0]?.reconciliation_id) {
          const res = await getTransactionDetails({ token, transactionId: appointment?.data?.data?.transactions[0]?.reconciliation_id });
          setTransactionDetails(res?.data?.data);
        }
      } catch (error) {
        firebase.crashlytics().log('Error in appointmentTransactionDetails');
        firebase.crashlytics().recordError(error);
      }
    }

    const fetchData = async () => {
      await appointmentTransactionDetails();
    };

    fetchData();
  }, []);

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      style={{ backgroundColor: colors.backgroundColor }}
    >
      <ImageBackground source={EspecialistBackground} style={styles.container} resizeMode="cover">
        <View style={styles.iconContainer}>
          <CloseIconCircle
            containerStyle={styles.closeIconstyles}
            iconSize={pixel(26)}
            onPress={() => goBack()}
          />
        </View>
        <View style={styles.mainContainer}>
          <View style={styles.imageContainer}>
            <Image
              source={
                appointmentDetails?.doctor?.avatar
                  ? { uri: appointmentDetails?.doctor?.avatar ?? '' }
                  : ErrorItem
              }
              style={styles.image}
              resizeMode="contain"
            />
          </View>

          <View style={styles.appointmentBoxdetailsStyle}>
            <Text style={{ ...font(600, 14, colors.primaryColor1) }}>
              {appointmentDetails?.doctor?.full_name}
            </Text>
            {Array.isArray(doctorSpecialties) && doctorSpecialties.length >= 1 ? (
              <View style={{ flexWrap: 'wrap', flexDirection: 'row', gap: pixel(5) }}>
                {doctorSpecialties.map((item, index) => (
                  <Text key={item?.id} style={{ ...font(400, 14, colors.descriptionColor) }}>
                    {item?.name} {index === doctorSpecialties.length - 1 ? '' : ', '}
                  </Text>
                ))}
              </View>
            ) : null}
            {appointmentDetails?.doctor?.phone_number && (
              <Text style={{ ...font(400, 14, colors.descriptionColor) }}>
                {appointmentDetails?.doctor?.phone_number}
              </Text>
            )}

            {appointmentDetails?.doctor?.email && (
              <Text style={{ ...font(400, 14, colors.descriptionColor) }}>
                {appointmentDetails?.doctor?.email}
              </Text>
            )}
          </View>

          <View>
            <View style={[styles.hDate, { marginTop: 7 }]}>
              <Text style={[styles.dateItem, { backgroundColor: colors.backgroundColor, ...font(600, 14, colors.primaryColor1) }]}>
                {t('appointment.billing')}
              </Text>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                <Text style={styles.dateItem}>
                  {dayjs(transaction?.created_at, 'YYYY-MM-DD').locale(i18n.language).format('DD [de] MMMM')}
                </Text>
                <Text style={styles.dateItem}>
                  {dayjs(transaction?.created_at).locale(i18n.language).format('hh:mm a')}
                </Text>
              </View>
            </View>
            <View style={[styles.hDate, { marginTop: 5 }]}>
              <Text style={[styles.dateItem, { backgroundColor: colors.backgroundColor, ...font(600, 14, colors.primaryColor1) }]}>
                {t('appointment.date_time')}
              </Text>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                <Text style={styles.dateItem}>
                  {dayjs(appointmentDetails?.appointment_date_two, 'YYYY-MM-DD').locale(i18n.language).format('DD [de] MMMM')}
                </Text>
                <Text style={styles.dateItem}>{appointmentDetails?.appointment_hour}</Text>
              </View>
            </View>
            <View style={[styles.hDate, { marginTop: 5 }]}>
              <Text style={[styles.dateItem, { backgroundColor: colors.backgroundColor, ...font(600, 14, colors.primaryColor1) }]}>
                {t('appointment.mode')}
              </Text>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                <Text style={styles.dateItem}>
                  {appointmentDetails?.channel === 'in_person' ? t('appointment.in_person') : t('appointment.video_call')}
                </Text>
              </View>
            </View>
          </View>

          {lat_long?.lat && lat_long?.long ? (
            <TouchableOpacity style={styles.mapContainer} disabled>
              <Map
                propAdd={{
                  latitude: lat_long?.lat,
                  longitude: lat_long?.long,
                }}
                isEditable={false}
              />
            </TouchableOpacity>
          ) : null}
          {appointmentDetails?.doctor?.office?.address ? (
            <AddressContainer
              showEdit={false}
              name={t('address.consult_address')}
              address={addressDetails || 'Not available'}
              containerStyles={{ borderWidth: 0 }}
            />
          ) : null}
          {transactionDetails && Array.isArray(transactionDetails?.payment_methods) &&
            (transactionDetails?.payment_methods ?? []).length > 0 ? (
            <AtmDetailsCard
              showArrowIcon={false}
              customCardDetails={transactionDetails?.payment_methods[0]}
              showContainer
              containerStyle={{
                backgroundColor: colors.boxColor,
              }}
            />
          ) : null}

          <ServiceDetails
            currency={getSymbolFromCurrency(transactionDetails?.currency || 'USD')}
            itemName={t('appointment.specialist_appointment')}
            itemDescription={itemDescription}
            itemPrice={transactionDetails?.amount || '0.00'}
            itemDiscount={transactionDetails?.[0]?.discount || '0.00'}
            itemAmount={1}
          />

          <PaymentInvoiceSummary
            currency={
              Array.isArray(transactionDetails?.payment_methods ?? []) && (transactionDetails?.payment_methods ?? []).length > 0
                ? getSymbolFromCurrency(transactionDetails?.currency)
                : '$'
            }
            subTotal={
              Array.isArray(transactionDetails?.payment_methods ?? []) && transactionDetails?.payment_methods.length > 0
                ? transactionDetails?.amount ?? '0.0'
                : '0.0'
            }
            showDiscount={false}
            showShipping={false}
            total={transactionDetails?.amount ?? '0.0'}
          />

          <PrimaryButton
            title={t('primary_Button.contact_support')}
            onPress={() => {
              supportContactUrl();
            }}
            buttonStyles={{
              backgroundColor: colors.whiteColor,
              borderWidth: 1,
              borderColor: colors.primaryColor1,
            }}
            textStyles={{ ...font(400, 16, colors.primaryColor1) }}
          />
        </View>
      </ImageBackground>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  hDate: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  dateItem: {
    ...font(400, 14, colors.descriptionColor),
    padding: pixel(6),
    borderRadius: 12,
    backgroundColor: colors.boxColor,
  },
  orderStatusStyle: { ...font(600, 20, colors.primaryColor1), alignSelf: 'center' },
  container: { flex: 1, marginBottom: 100, width: '100%' },
  closeIconstyles: { height: hp(34), width: wp(34), backgroundColor: colors.whiteColor },
  iconContainer: {
    backgroundColor: colors.transparentColor,
    height: '12%',
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingTop: hp(20),
    paddingRight: 25,
  },
  appointmentBoxdetailsStyle: {
    backgroundColor: colors.boxColor,
    gap: 7,
    paddingVertical: hp(8),
    paddingHorizontal: wp(16),
    borderRadius: pixel(12),
  },
  mainContainer: {
    backgroundColor: colors.backgroundColor,
    marginTop: hp(40),
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    flex: 1,
    paddingHorizontal: wp(16),
    paddingVertical: hp(20),
    paddingBottom: hp(100),
    gap: hp(20),
  },
  imageContainer: {
    height: pixel(100),
    backgroundColor: 'transparent',
    alignItems: 'center',
    marginTop: '-15%',
  },
  image: { height: pixel(100), width: pixel(100), borderRadius: 500 },
  itemImage: { height: hp(72), width: wp(64), borderRadius: 10 },
  quantityContainer: {
    borderWidth: 1,
    padding: 5,
    borderColor: colors.textInputColor,
    borderRadius: 4,
    maxWidth: 50,
    maxHeight: 30,
    overflow: 'scroll',
  },
  itemContainer: {
    flexDirection: 'row',
    padding: 12,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  infoContainer: { paddingHorizontal: 15, gap: 7 },
  productNameText: { ...font(400, 14, colors.descriptionColor), width: '70%' },
  actualPriceText: {
    ...font(400, 12, colors.descriptionColor),
    textDecorationLine: 'line-through',
  },
  quantityContainerText: { ...font(600, 14, colors.primaryColor1) },
  priceContainer: { flexDirection: 'row', gap: 20, alignItems: 'center' },
  detailContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  imageStyle: { height: pixel(60), width: pixel(60), borderRadius: 500 },
  profileImage: { height: pixel(56), width: pixel(56) },
  mapContainer: {
    height: hp(150),
    backgroundColor: colors.backgroundColor,
    marginBottom: 20,
  },
});
