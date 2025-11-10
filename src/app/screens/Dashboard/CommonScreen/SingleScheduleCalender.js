import React, { useEffect, useState } from 'react';
import { BackHandler, ImageBackground, StyleSheet, Text, View } from 'react-native';
import { colors, hp, pixel, wp, font, dimens } from '../../../utils';
import CommonHeader from '../../../components/CommonHeader';
import TimeSlot from './TimeSlot';
import { goBack, navigate } from '../../../navigation/RouterServices';
import CartBottom from '../labsPharmacy/CartBottom';
import { useDispatch, useSelector } from 'react-redux';
import DatePicker from 'react-native-neat-date-picker';
import dayjs from 'dayjs';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import showAlert from '../../../components/ErrorPages/CommingSoom';
import { setAppointmentTimeDetails } from '../../../redux/Appointment/AppointmentSlice';
import { useTranslation } from 'react-i18next';
import { Switch } from '../../../components';
import { addArrayItemIntoCart } from '../../../redux/Cart/service';
import { useFocusEffect } from '@react-navigation/native';
import getSymbolFromCurrency from 'currency-symbol-map';
import { setDeliveryAmount, setSelectedCoupon } from '../../../redux/LoginSignup/LoginSignupSlice';
import { setUploadedFilesURLS } from '../../../redux/Cart/CartSlice';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';
import { transformData } from '../../../utils/arrayTransform';
import { getLabAvailability } from '../../../services/ScreenAPI/OrderAPI';

function SingleScheduleCalender() {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const [isShowVariant, setIsShowVariant] = useState(false);
  const [variantOne, setVariantOne] = useState({});
  const [variantTwo, setVariantTwo] = useState({});
  const [selectedOption, setSelectedOption] = useState('1');
  const { cartCompany, cartItems, loading: loadingCart } = useSelector((store) => store.cartReducer);
  const [currentMonth, setCurrentMonth] = useState(dayjs().format('YYYY-MM-DD'));
  const { imageUrl, fullObject } = useSelector((store) => store.dashboardReducer);
  const [showDatePickerSingle, setShowDatePickerSingle] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [slotsData, setSlotsData] = useState([]);
  const [value, setValue] = useState('');
  const [keyboardShow, setKeyboardShow] = useState(false);
  const { userData, token } = useSelector((store) => store.loginSignupReducer);

  useEffect(() => {
    const { type } = cartCompany || {};
    if ([5, 6, 7].includes(type) && Array.isArray(cartItems) && cartItems.length) {
      const { variants } = cartItems[0];
      if (Array.isArray(variants) && variants.length > 1) {
        setVariantOne(variants[0]);
        setVariantTwo(variants[1]);
        setIsShowVariant(true);
      }
    }
  }, []);

  useEffect(() => {
    async function getLaboratoryAvailability() {
      try {
        setIsLoading(true);
        const response = await getLabAvailability({
          token,
          companyId: cartCompany?.id,
          from: dayjs().format('YYYY-MM-DD'),
          to: dayjs().add(2, 'week').format('YYYY-MM-DD'),
        });

        const slotsFromServer = transformData(response?.data);
        setSlotsData(slotsFromServer);
        setSelectedDate(currentMonth);
      } catch (error) {
        setIsLoading(false);
        firebase.crashlytics().log('getLaboratoryAvailability error');
        firebase.crashlytics().recordError(error);
      } finally {
        setIsLoading(false);
      }
    }

    getLaboratoryAvailability();
  }, []);

  function removeVarientPrice() {
    if (cartCompany?.type !== 0 && cartCompany?.type !== 4 && cartCompany !== 8) {
      const updatedCartItems = cartItems.map((item) => ({
        ...item,
        price: item.actual_price ? item.actual_price : item.price,
        price_regular: item.actual_regular_price ? item.actual_regular_price : item.price_regular,
      }));
      dispatch(addArrayItemIntoCart(updatedCartItems));
    }
  }

  useFocusEffect(
    React.useCallback(() => {
      const onBackPress = () => {
        removeVarientPrice();
        goBack();
        return true;
      };

      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        onBackPress,
      );

      return () => backHandler.remove();
    }, [dispatch])
  );

  const onCancelSingle = () => {
    setShowDatePickerSingle(false);
  };

  const handleOptionSelect = (key) => {
    setSelectedOption(key);
  };

  const onConfirmSingle = (output) => {
    setCurrentMonth(output.dateString);
    setShowDatePickerSingle(false);
  };
  async function removeAppliedData() {
    await Promise.all[
      (dispatch(setSelectedCoupon({})),
        dispatch(setDeliveryAmount(null)),
        dispatch(setUploadedFilesURLS([])))
    ];
  }

  const HandleCartBottom = () => {
    return (
      <CartBottom
        title={t('Cart.confirm_appointment')}
        show={!showDatePickerSingle}
        loading={loadingCart || isLoading}
        onPress={async () => {
          try {
            if (!selectedDate) {
              showAlert(t('schedulling_calender.error'), t('schedulling_calender.selectDate_Error'));
              throw new Error('!selectedDate');
            } else if (!selectedTime) {
              showAlert(t('schedulling_calender.error'), t('schedulling_calender.selectTime_error'));
              throw new Error('!selectedTime');
            } else if (!value || value.trim().length <= 0) {
              showAlert(t('schedulling_calender.error'), t('schedulling_calender.reason_error'));
              throw new Error('!value || value.trim().length <= 0');
            } else {
              const selectVarant = selectedOption == 1 ? variantOne : variantTwo;
              dispatch(setAppointmentTimeDetails({
                selectedDate,
                selectedTime,
                reason: value,
                id: selectVarant?.id,
                type: selectVarant?.name,
                in_person: variantTwo?.id === selectVarant?.id,
              }));
              if (isShowVariant) {
                const updatedCartItems = cartItems.map((item) => ({
                  ...item,
                  actual_price: item.price,
                  actual_regular_price: item.price_regular,
                  price: selectVarant?.price,
                  price_regular: selectVarant?.price_regular,
                  variant_id: selectVarant?.id,
                }));
                dispatch(addArrayItemIntoCart(updatedCartItems));
              }
              await removeAppliedData();
              navigate('PaymentScreen');
            }
          } catch (error) {
            firebase.crashlytics().log('HandleCartBottom error');
            firebase.crashlytics().recordError(error);
          }
        }}
      />
    );
  };

  return (
    <View style={styles.container}>
      <ImageBackground source={imageUrl} style={styles.contanerStyleBox} resizeMode="cover">
        <CommonHeader
          title={cartCompany?.name}
          showTitleDescription={''}
          centerTitleColor={{ color: fullObject?.titleColor }}
          subDescStyle={{ color: fullObject?.titleColor }}
          backIconColor={fullObject?.titleColor}
          onBackPress={() => removeVarientPrice()}
        />
      </ImageBackground>
      {isShowVariant && (
        <View style={{ width: '100%', paddingHorizontal: 20, paddingTop: 20, gap: pixel(10) }}>
          <Text style={{ ...font(600, 14, colors.descriptionColor) }}>{t('schedulling_calender.heading')}</Text>
          <Switch
            label1={variantOne?.name}
            label2={variantTwo?.name}
            value={handleOptionSelect}
            sublabel1={
              userData?.active_plan
                ? getSymbolFromCurrency(cartItems[0]?.currency) + ' ' + variantOne?.price
                : getSymbolFromCurrency(cartItems[0]?.currency) + ' ' + variantOne?.price_regular
            }
            sublabel2={
              userData?.active_plan
                ? getSymbolFromCurrency(cartItems[0]?.currency) + ' ' + variantTwo?.price
                : getSymbolFromCurrency(cartItems[0]?.currency) + ' ' + variantTwo?.price_regular
            }
            subLebalStyle={{
              marginTop: 5,
              marginBottom: 3,
              ...font(600, 20, colors.primaryColor1),
            }}
          />
        </View>
      )}
      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: hp(200),
          width: wp(390),
        }}
        extraHeight={300}
        onKeyboardDidShow={() => setKeyboardShow(true)}
        onKeyboardWillShow={() => {
          setKeyboardShow(true);
        }}
        onKeyboardWillHide={() => setKeyboardShow(false)}
        onKeyboardDidHide={() => setKeyboardShow(false)}
      >
        <View style={styles.webBoxStyle}>
          <TimeSlot
            currentMonthValue={currentMonth}
            showDatePickerSingle={showDatePickerSingle}
            setShowDatePickerSingle={setShowDatePickerSingle}
            selectedDate={selectedDate}
            setSelectedDate={setSelectedDate}
            selectedTime={selectedTime}
            setSelectedTime={setSelectedTime}
            value={value}
            setValue={setValue}
            slotsData={slotsData}
          />
        </View>
        {keyboardShow ? <HandleCartBottom /> : null}
      </KeyboardAwareScrollView>

      {keyboardShow ? null : <HandleCartBottom />}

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

export default SingleScheduleCalender;

const styles = StyleSheet.create({
  dateBox: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 10 },
  dateTextStyle: { ...font(600, 16, colors.primaryColor1) },
  downIconStyle: {
    color: colors.primaryColor1,
    fontSize: pixel(25),
  },
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colors.transparentColor,
    height: dimens.height,
  },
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
