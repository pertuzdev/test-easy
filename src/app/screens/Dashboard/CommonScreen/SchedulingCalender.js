import React, { useEffect, useState } from 'react';
import { ImageBackground, StyleSheet, View, Text, FlatList } from 'react-native';
import DatePicker from 'react-native-neat-date-picker';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import dayjs from 'dayjs';
import getSymbolFromCurrency from 'currency-symbol-map';
import { useTranslation } from 'react-i18next';
// redux
import { useDispatch, useSelector } from 'react-redux';
// utils
import { colors, hp, pixel, wp, font } from '../../../utils';
// components
import CommonHeader from '../../../components/CommonHeader';
import { EmptyList, Switch, UserDetailBox } from '../../../components';
import CartBottom from '../labsPharmacy/CartBottom';
import showAlert from '../../../components/ErrorPages/CommingSoom';
import TimeSlotSpecelist from './TimeSlotSpecelist';
import LoadingModal from '../../../components/Loders/LoadingModal';
// routes
import { navigate } from '../../../navigation/RouterServices';
// redux
import { setAppointmentTimeDetails } from '../../../redux/Appointment/AppointmentSlice';
// services
import { getDoctorAvailability } from '../../../services/ScreenAPI/SpecialistAPI';
import { HomeHeaderBackground } from '../../../../assets/image';
import { setDeliveryAmount, setSelectedCoupon } from '../../../redux/LoginSignup/LoginSignupSlice';
import { setUploadedFilesURLS } from '../../../redux/Cart/CartSlice';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';

import { GetBeneficiary } from '../../../services/ScreenAPI/PlansAPI';
import { transformData } from '../../../utils/arrayTransform';

function SchedulingCalender() {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { userData, token } = useSelector((store) => store.loginSignupReducer);
  const [selectedOption, setSelectedOption] = useState('1');
  const [currentMonth, setCurrentMonth] = useState(dayjs().format('YYYY-MM-DD'));
  const { fullObject } = useSelector((store) => store.dashboardReducer);
  const { selectDoctor } = useSelector((store) => store.userAppointmentReducer);
  const [showDatePickerSingle, setShowDatePickerSingle] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [value, setValue] = useState('');
  const [virtualPrice, setVirtualPrice] = useState({});
  const [presencial, setPresencial] = useState({});
  const [specelitesName, setSpecelitesName] = useState('');
  const [slotsData, setSlotsData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [beneficiaryList, setBeneficiaryList] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState(userData?.id);

  const doctorNotPresent = (userData?.active_plan
    ? presencial?.easy_price == '0.00'
    : presencial?.regular_price == '0.00') && !selectDoctor?.isFree;

  const doctorOfferVirtual = (
    Number(virtualPrice?.easy_price) > 0 ||
    Number(virtualPrice?.regular_price) > 0
  );
  const handleOptionSelect = (key) => {
    setSelectedOption(key);
  };
  const onCancelSingle = () => {
    setShowDatePickerSingle(false);
  };

  const onConfirmSingle = (output) => {
    setCurrentMonth(output.dateString);
    setShowDatePickerSingle(false);
  };

  async function getAllBeneficiary() {
    try {
      const response = await GetBeneficiary({ token });
      setBeneficiaryList(response?.data?.beneficiaries);
      const minors = response?.data?.beneficiaries.filter(beneficiary => {
        const birthDate = new Date(beneficiary.date_of_birth);
        const age = new Date().getFullYear() - birthDate.getFullYear();
        return age < 18;
      });
      if (minors.length > 0 && fullObject?.type !== 'pediatric') {
        //add your self to the list
        minors.unshift({
          id: userData?.id,
          first_name: 'Es para mí.',
          date_of_birth: userData?.date_of_birth,
          avatar: userData?.avatar,
          email: userData?.email,
          last_name: '',
          phone_number: userData?.phone_number,
          sex: userData?.sex,
          type_of_blood: userData?.type_of_blood,
        });
      } else {
        setSelectedUserId(minors[0]?.id);
      }
      minors.forEach(el => {
        el.age = new Date().getFullYear() - new Date(el.date_of_birth).getFullYear();
      });
      setBeneficiaryList(minors);
    } catch (error) {
      firebase.crashlytics().log('Get beneficiaries list error schedule appointment');
      firebase.crashlytics().recordError(error);
    }
  }

  useEffect(() => {
    async function getBeneficiaryData() {
      try {
        setLoading(true);

        if (selectDoctor?.fees) {
          if (Array.isArray(selectDoctor?.fees)) {
            selectDoctor?.fees.map((item) => {
              if (item?.type === 'Presencial') {
                setPresencial(item);
              } else if (item?.type === 'Virtual') {
                setVirtualPrice(item);
              }
            });
          }
        }
        if (Array.isArray(selectDoctor?.specialties) && selectDoctor?.specialties.length > 0) {
          selectDoctor?.specialties.map((item) => {
            if (specelitesName.trim() != '') {
              setSpecelitesName(specelitesName + ', ' + item?.name);
            } else {
              setSpecelitesName(item?.name);
            }
          });
        }

        await Promise.all(
          [getAllBeneficiary()],
          [selectedDoctorAvailability()]
        );
      } catch (error) {
        setLoading(false);
        firebase.crashlytics().log('getBeneficiaryData error');
        firebase.crashlytics().recordError(error);
      } finally {
        setLoading(false);
      }
    }

    getBeneficiaryData();
  }, []);

  async function selectedDoctorAvailability() {
    setLoading(true);
    try {
      const response = await getDoctorAvailability({
        token,
        doctorId: selectDoctor?.id,
        from: dayjs().format('YYYY-MM-DD'),
        to: dayjs().add(2, 'week').format('YYYY-MM-DD'),
      });

      const slotsServerData = transformData(response?.data);

      setSlotsData(slotsServerData);
      setTimeout(() => {
        setSelectedDate({});
        setSelectedDate(currentMonth);
      }, 200);
    } catch (error) {
      firebase.crashlytics().log('doctor availability error');
      firebase.crashlytics().recordError(error);
    } finally {
      setLoading(false);
    }
  }
  async function removeAppliedData() {
    await Promise.all[
      (dispatch(setSelectedCoupon({})),
        dispatch(setDeliveryAmount(null)),
        dispatch(setUploadedFilesURLS([])))
    ];
  }

  return (
    <View style={styles.container}>
      <ImageBackground
        source={HomeHeaderBackground}
        style={styles.contanerStyleBox}
        resizeMode="cover"
      >
        <CommonHeader
          title={selectDoctor?.full_name}
          showTitleDescription={specelitesName}
          centerTitleColor={{ color: fullObject?.titleColor }}
          subDescStyle={{ color: fullObject?.titleColor }}
          backIconColor={fullObject?.titleColor}
        />
      </ImageBackground>

      <View style={{ width: '100%', paddingHorizontal: 20, paddingTop: 20, gap: pixel(10) }}>
        <Text style={{ ...font(600, 14, colors.descriptionColor) }}>
          {t('schedulling_calender.heading')}
        </Text>
        <Switch
          label1={t('schedulling_calender.virtual')}
          label2={t('schedulling_calender.present')}
          value={handleOptionSelect}
          sublabel1={
            !doctorOfferVirtual ?
              'N/A' :
              userData?.active_plan ?
                getSymbolFromCurrency(virtualPrice?.currency) + ' ' + virtualPrice?.easy_price :
                getSymbolFromCurrency(virtualPrice?.currency) + ' ' + virtualPrice?.regular_price
          }
          sublabel2={
            doctorNotPresent
              ? 'N/A'
              : userData?.active_plan
                ? getSymbolFromCurrency(presencial?.currency) + ' ' + presencial?.easy_price
                : getSymbolFromCurrency(presencial?.currency) + ' ' + presencial?.regular_price
          }
          subLebalStyle={{
            marginTop: 5,
            marginBottom: 3,
            ...font(600, 20, colors.primaryColor1),
          }}
          doctorNotPresent={selectedOption == 2 && doctorNotPresent}
          doctorOfferVirtual={doctorOfferVirtual}
        />
      </View>
      {(selectedOption == 2 && doctorNotPresent) || (selectedOption == 1 && !doctorOfferVirtual) ? (
        <View style={{ flex: 1, marginBottom: hp(200) }}>
          <EmptyList title={t('schedulling_calender.doctor_not_offer_this')} />
        </View>
      ) : (
        <KeyboardAwareScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 200 }}
          extraHeight={300}
        >
          <View style={styles.webBoxStyle}>
            <TimeSlotSpecelist
              currentMonthValue={currentMonth}
              showDatePickerSingle={showDatePickerSingle}
              setShowDatePickerSingle={setShowDatePickerSingle}
              selectedDate={selectedDate}
              setSelectedDate={setSelectedDate}
              selectedTime={selectedTime}
              setSelectedTime={setSelectedTime}
              value={value}
              setValue={setValue}
              slotData={slotsData}
            />
          </View>

          {Array.isArray(beneficiaryList) &&
            beneficiaryList.length > 0 && (
              <View style={{ width: '100%', paddingHorizontal: 20, marginTop: 20 }}>
                <Text
                  style={{ ...font(600, 14, colors.descriptionColor) }}>
                  {t('medical_consult.for_whom')}
                </Text>
                <FlatList
                  data={beneficiaryList}
                  contentContainerStyle={{ gap: hp(20) }}
                  keyExtractor={(item) => item.id}
                  renderItem={({ item }) => {
                    const fullName = `${item.first_name} ${item.last_name}`;
                    return (
                      <UserDetailBox
                        userName={fullName}
                        id={item.id}
                        onTap={() => setSelectedUserId(item.id)}
                        imageSource={item.avatar}
                        showDeleteIcon={false}
                        isRadioButton={true}
                        isChecked={selectedUserId == item.id}
                        age={item?.age}
                        sex={item?.sex}
                        theme="dark"
                      />
                    );
                  }}
                />
              </View>
            )}

          <CartBottom
            title={t('Cart.confirm_appointment')}
            show={!showDatePickerSingle}
            onPress={async () => {
              if (!selectedDate) {
                showAlert(
                  (title = t('schedulling_calender.error')),
                  (description = t('schedulling_calender.selectDate_Error'))
                );
              } else if (!selectedTime) {
                showAlert(
                  (title = t('schedulling_calender.error')),
                  (description = t('schedulling_calender.selectTime_error'))
                );
              } else if (!value || value.trim().length <= 0) {
                showAlert(
                  (title = t('schedulling_calender.error')),
                  (description = t('schedulling_calender.reason_error'))
                );
              } else {
                var selectData;
                if (selectedOption == 1) {
                  selectData = virtualPrice;
                } else {
                  selectData = presencial;
                }
                let checkoutData = {};
                try {
                  const formatNumber = (num) => {
                    return num.toFixed(2).padStart(5, '0');
                  };

                  checkoutData = {
                    hasSubscription: userData?.active_plan,
                    discountEasyMD: userData?.active_plan ?
                      formatNumber(Number(selectData?.regular_price - selectData?.easy_price)) : '0.00',
                    regular_price: selectData?.regular_price,
                  };
                } catch (error) {
                  firebase.crashlytics().log('checkoutData error');
                  firebase.crashlytics().recordError(error);
                }

                dispatch(
                  setAppointmentTimeDetails({
                    selectedDate: selectedDate,
                    selectedTime: selectedTime,
                    reason: value,
                    planAmoutObj: {
                      type: selectData?.type,
                      totalAmount: userData?.active_plan
                        ? selectData?.easy_price
                        : selectData?.regular_price,
                      currency: 'USD',
                    },
                    checkoutData: checkoutData,
                    type: selectData?.type,
                    beneficiary_id: selectedUserId,
                    in_person: selectData?.id === presencial?.id,
                  })
                );
                await removeAppliedData();
                navigate('PaymentScreenAppointment');
              }
            }}
          />
        </KeyboardAwareScrollView>
      )}
      <LoadingModal visible={loading} />
      <DatePicker
        isVisible={showDatePickerSingle}
        mode={'single'}
        minDate={new Date()}
        onCancel={onCancelSingle}
        onConfirm={onConfirmSingle}
        language="es"
      />
    </View>
  );
}

export default SchedulingCalender;

const styles = StyleSheet.create({
  dateBox: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 10 },
  dateTextStyle: { ...font(600, 16, colors.primaryColor1) },
  downIconStyle: {
    color: colors.primaryColor1,
    fontSize: pixel(25),
  },
  container: { flex: 1, alignItems: 'center', backgroundColor: colors.transparentColor },
  contanerStyleBox: {
    height: hp(125),
    width: '100%',
    backgroundColor: colors.transparentColor,
    borderBottomRightRadius: 25,
    borderBottomLeftRadius: 25,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  webBoxStyle: {
    width: '100%',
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
});
