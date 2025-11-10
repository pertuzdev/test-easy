import { Text, View, Image } from 'react-native';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CommonHeader, FormInput, PrimaryButton } from '../../../components';
import { useTranslation } from 'react-i18next';
import { colors, font, hp, pixel, wp } from '../../../utils';
import { Formik } from 'formik';

import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { Visa } from '../../../../assets/image';
import commonStyles from '../../../utils/commonStyles';
import { MasterCardIcon } from '../../../../assets/icons';
import { PaymentCardSchema } from '../../../utils/validations/validationSchema';
import { createBillCentrixCard, createCard } from '../../../services/ScreenAPI/PaymentAPI';
import { useSelector } from 'react-redux';
import CountryModal from '../../../components/CountryModal';
import { dropDownIconBox } from '../../../components/CommonUseIcon';
import dayjs from 'dayjs';

import { goBack, navigate } from '../../../navigation/RouterServices';
import LoadingModal from '../../../components/Loders/LoadingModal';
import { notify } from '../../../utils/notifications';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';

export default function AddPaymentMethod({ }) {
  const { t } = useTranslation();
  const [countryModal, setCountryModal] = useState(false);

  const [country, setCountry] = useState(null);
  const [countryError, setCountryError] = useState(false);
  const [loading, setLoading] = useState(false);
  const { token } = useSelector((store) => store.loginSignupReducer);

  async function createPaymentCard(values) {
    var names = values.cardholderName.trim().split(' ');
    if (names.length < 2) {
      notify({ type: 'error', title: 'Nombre demasiado corto' });
      return;
    }
    setLoading(true);
    var firstName = names[0];
    var lastName = '';
    for (let i = 1; i < names.length; i++) {
      lastName = lastName + names[i] + ' ';
    }
    const cardNumber = values.cardNumber.split(' ').join('');

    try {
      if (country.id !== 'PA') {
        await createCard({
          token,
          expiration: `${dayjs(values.expMonth, 'M').format('MM')}/${values.expYear}`,
          cardNumber: cardNumber,
          cvv: values.cvv,
          first_name: firstName,
          last_name: lastName,
          countryCode: country.id,
          address: values.address,
          city: values.city,
        });
      } else {
        await createBillCentrixCard({
          token,
          numberCreditCard: cardNumber,
          expMonthCreditCard: dayjs(values.expMonth, 'M').format('MM'),
          expYearCreditCard: values.expYear,
          cvv: values.cvv,
          nameHolderCreditCard: values.cardholderName,
        });
      }

      goBack();
      navigate('AddPaymentCardSuccess');
    } catch (error) {
      notify({ type: 'error', title: 'Error al crear la tarjeta de pago' });
      firebase.crashlytics().log('Error al crear la tarjeta de pago');
      firebase.crashlytics().recordError(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.whiteColor, paddingTop: hp(40) }}>
        <CommonHeader title={t('payment_method.add_payment_method')} />
        <KeyboardAwareScrollView
          contentContainerStyle={{
            padding: pixel(30),
            justifyContent: 'space-between',
            paddingBottom: hp(100),
          }}
        >
          <View style={{ gap: hp(20) }}>
            <Text style={{ ...font(400, 14, colors.descriptionColor), textAlign: 'center' }}>
              {t('payment_method.complete_address_details')}
            </Text>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                gap: 10,
              }}
            >
              <Image source={Visa} style={{ height: 20, width: 70 }} resizeMode="contain" />
              <MasterCardIcon height={29} width={40} fill={'black'} />
            </View>
            <Formik
              validateOnChange
              initialValues={{
                cardholderName: '',
                cardNumber: '',
                expMonth: '',
                expYear: '',
                cvv: '',
                address: '',
                city: '',
              }}
              validationSchema={PaymentCardSchema}
              onSubmit={(values) => {
                if (country == null) { setCountryError(true); }
                createPaymentCard(values);
              }}
            >
              {({ handleSubmit, values, errors, touched, handleChange, handleBlur }) => (
                <>
                  <FormInput
                    label={t('payment_method.name_on_card') + ' *'}
                    placeholder=""
                    error={errors.cardholderName && touched.cardholderName}
                    value={values.cardholderName}
                    onChangeText={handleChange('cardholderName')}
                    onBlur={handleBlur('cardholderName')}
                    errorMessage={errors.cardholderName}
                    color={colors.secondaryColor2}
                    errorBorder={
                      errors.cardholderName &&
                      touched.cardholderName &&
                      commonStyles.errorBoxBorderColor
                    }
                  />
                  <FormInput
                    label={t('payment_method.number_on_card') + ' *'}
                    placeholder=" "
                    error={errors.cardNumber && touched.cardNumber}
                    value={
                      values.cardNumber == ''
                        ? values.cardNumber
                        : values.cardNumber
                          .trim()
                          .split(' ')
                          .join('')
                          .match(/.{1,4}/g)
                          .join(' ')
                    }
                    onBlur={handleBlur('cardNumber')}
                    onChangeText={handleChange('cardNumber')}
                    errorBorder={
                      errors.cardNumber && touched.cardNumber && commonStyles.errorBoxBorderColor
                    }
                    errorMessage={errors.cardNumber}
                    keyboardType={'numeric'}
                    maxLength={20}
                  />
                  <FormInput
                    label={t('payment_method.cvv') + ' *'}
                    placeholder=""
                    error={errors.cvv && touched.cvv}
                    onBlur={handleBlur('cvv')}
                    value={values.cvv}
                    onChangeText={handleChange('cvv')}
                    errorBorder={errors.cvv && touched.cvv && commonStyles.errorBoxBorderColor}
                    errorMessage={errors.cvv}
                    keyboardType={'numeric'}
                    maxLength={3}
                  />
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                    }}
                  >
                    <View style={{ width: '48%' }}>
                      <FormInput
                        label={t('payment_method.month') + '(MM) *'}
                        placeholder=""
                        value={values.expMonth}
                        onBlur={handleBlur('expMonth')}
                        onChangeText={handleChange('expMonth')}
                        error={errors.expMonth && touched.expMonth}
                        errorBorder={
                          errors.expMonth && touched.expMonth && commonStyles.errorBoxBorderColor
                        }
                        errorMessage={errors.expMonth}
                        keyboardType={'numeric'}
                        maxLength={2}
                      />
                    </View>
                    <View style={{ width: '48%' }}>
                      <FormInput
                        label={t('payment_method.year') + '(YYYY) *'}
                        placeholder=""
                        value={values.expYear}
                        onBlur={handleBlur('expYear')}
                        onChangeText={handleChange('expYear')}
                        error={errors.expYear && touched.expYear}
                        errorBorder={
                          errors.expYear && touched.expYear && commonStyles.errorBoxBorderColor
                        }
                        errorMessage={errors.expYear}
                        keyboardType={'numeric'}
                        maxLength={4}
                      />
                    </View>
                  </View>

                  <FormInput
                    label={t('payment_method.country') + ' *'}
                    placeholder=""
                    value={country?.name}
                    IconRight={dropDownIconBox}
                    error={countryError}
                    errorBorder={countryError && commonStyles.errorBoxBorderColor}
                    errorMessage={'Se debe seleccionar el país.'}
                    edit={false}
                    onInputPress={() => setCountryModal(true)}
                    RightIconPress={() => setCountryModal(true)}
                  />
                  <FormInput
                    label={t('payment_method.city') + ' *'}
                    placeholder=""
                    value={values.city}
                    onBlur={handleBlur('city')}
                    onChangeText={handleChange('city')}
                    error={errors.city && touched.city}
                    errorBorder={errors.city && touched.city && commonStyles.errorBoxBorderColor}
                    errorMessage={errors.city}
                    containerStyle={{ width: '45%' }}
                  />
                  <FormInput
                    label={t('payment_method.address') + ' *'}
                    placeholder=""
                    value={values.address}
                    onChangeText={handleChange('address')}
                    error={errors.address && touched.address}
                    onBlur={handleBlur('address')}
                    errorBorder={
                      errors.address && touched.address && commonStyles.errorBoxBorderColor
                    }
                    errorMessage={errors.address}
                  />
                  <PrimaryButton
                    title={t('Guardar')}
                    textStyles={{ ...font(400, 16) }}
                    onPress={() => {
                      if (country == null) {
                        setCountryError(true);
                        handleSubmit();
                      } else {
                        setCountryError(false);
                        handleSubmit();
                      }
                    }}
                  />
                </>
              )}
            </Formik>
          </View>
          <CountryModal
            countryModal={countryModal}
            setCountryModal={setCountryModal}
            setCountry={setCountry}
            setCountryError={setCountryError}
          />
        </KeyboardAwareScrollView>
      </SafeAreaView>
      <LoadingModal visible={loading} />
    </>
  );
}
