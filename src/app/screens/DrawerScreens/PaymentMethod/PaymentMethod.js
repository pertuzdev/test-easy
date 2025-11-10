import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  ImageBackground,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import RBSheet from 'react-native-raw-bottom-sheet';

import { CommonHeader, EmptyList, GenericIcon, PrimaryButton } from '../../../components';
import { TrashIconCircle } from '../../../components/CommonUseIcon';

import { Card_background_MasterCard, Card_background_Visa } from '../../../../assets/image';
import { MasterCardIcon, VisaIcon } from '../../../../assets/icons';

import { colors, hp, wp, font, pixel } from '../../../utils';
import { navigate } from '../../../navigation/RouterServices';
import {
  addDefaultCard,
  deletePaymentCard,
  getPaymentCards,
} from '../../../services/ScreenAPI/PaymentAPI';
import { useDispatch, useSelector } from 'react-redux';
import CompanyItemPlaceholder from '../../../components/Loders/CompanyItemPlaceholder';
import { useIsFocused } from '@react-navigation/native';
import { setAtmCard } from '../../../redux/LoginSignup/LoginSignupSlice';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';
import dayjs from 'dayjs';

export default function PaymentMethod() {
  const { t } = useTranslation();
  const refRBSheet = useRef();
  const dispatch = useDispatch();
  const isFocused = useIsFocused();
  const [paymentCardList, setPaynentCardList] = useState();
  const [loading, setLoading] = useState(false);
  const [cardId, setCardId] = useState(0);
  const { token, defaultAtmCard } = useSelector((store) => store.loginSignupReducer);
  const openBottomSheet = () => {
    refRBSheet.current.open();
  };

  async function getAllPaymentCards() {
    setLoading(true);
    try {
      const res = await getPaymentCards({ token });
      setPaynentCardList(res?.data);
    } catch (error) {
      firebase.crashlytics().log('PaymentMethod getAllPaymentCards() get all payment cards error');
      firebase.crashlytics().recordError(error);
      setLoading(false);
    } finally {
      setLoading(false);
    }
  }
  async function removePaymentCard() {
    setLoading(true);
    try {
      await deletePaymentCard({ token, itemId: cardId });
      refRBSheet.current.close(), getAllPaymentCards();
      if (cardId === defaultAtmCard?.id) {
        dispatch(setAtmCard(null));
      }
    } catch (error) {
      firebase.crashlytics().log('PaymentMethod removePaymentCard() get all payment cards error');
      firebase.crashlytics().recordError(error);
    } finally {
      setLoading(false);
    }
  }

  async function updateDefaultCard(value) {
    setLoading(true);
    try {
      await addDefaultCard({ token, id: value })
        .then(() => getAllPaymentCards())
        .catch((err) => {
          firebase.crashlytics().log('PaymentMethod addDefaultCard() update default card api error');
          firebase.crashlytics().recordError(err);
        });
    } catch (error) {
      firebase.crashlytics().log('PaymentMethod updateDefaultCard() error');
      firebase.crashlytics().recordError(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getAllPaymentCards();
  }, [isFocused]);

  const PaymentCard = ({ dataObject }) => {
    const isMasterCard = dataObject?.type === 'mastercard';
    const defaultCard = dataObject?.is_default === 1;

    return (
      <TouchableOpacity
        onPress={() => {
          dispatch(setAtmCard(dataObject)), updateDefaultCard(dataObject?.id);
        }}
      >
        <ImageBackground
          resizeMode="contain"
          source={isMasterCard ? Card_background_MasterCard : Card_background_Visa}
          style={styles.cardBackground}
        >
          <View style={styles.cardHeader}>
            <View style={styles.cardExpiration}>
              <Text style={styles.cardText}>{dataObject?.cardholder}</Text>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={[styles.cardText]}>{dataObject?.card_number_mask.slice(8)} </Text>
                <Text style={[styles.cardText]}>
                  {dataObject?.expiration_month +
                    '/' +
                    dayjs(dataObject?.expiration_year, 'YYYY').format('YY')}
                </Text>
              </View>
            </View>
            {isMasterCard ? (
              <MasterCardIcon height={hp(36)} width={wp(45)} />
            ) : (
              <VisaIcon height={hp(36)} width={wp(45)} />
            )}
          </View>
          <View style={[styles.cardDetails, { paddingBottom: isMasterCard ? 10 : 0 }]}>
            <View
              style={{
                borderWidth: 2,
                borderColor: colors.whiteColor,
                height: pixel(30),
                width: pixel(30),
                borderRadius: pixel(30),
                backgroundColor: defaultCard ? colors.mainColor : 'transparent',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              {defaultCard ? (
                <GenericIcon
                  isMaterialCommunityIcons
                  name={'check'}
                  style={{ fontSize: pixel(16), color: colors.whiteColor }}
                />
              ) : null}
            </View>
            <TrashIconCircle
              containerStyle={styles.trashIconContainer}
              iconColor={colors.labColor}
              onPress={() => {
                openBottomSheet(), setCardId(dataObject?.id);
              }}
            />
          </View>
        </ImageBackground>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <CommonHeader title={t('payment_method.header')} />
      {loading ? (
        <View
          style={{
            flex: 1,
            justifyContent: 'space-around',
            paddingHorizontal: 20,
            marginBottom: hp(100),
          }}
        >
          <CompanyItemPlaceholder />
          <CompanyItemPlaceholder />
          <CompanyItemPlaceholder />
          <CompanyItemPlaceholder />
          <CompanyItemPlaceholder />
        </View>
      ) : (
        <View style={styles.contentContainer}>
          {Array.isArray(paymentCardList) && paymentCardList.length > 0 ? (
            <FlatList
              showsVerticalScrollIndicator={false}
              data={paymentCardList}
              renderItem={({ item }) => {
                return <PaymentCard dataObject={item} bgImage={Card_background_Visa} />;
              }}
            />
          ) : (
            <EmptyList title={t('payment_method.empty_payment_method')} />
          )}
          <View style={{ paddingBottom: hp(40) }}>
            <PrimaryButton
              title={`Agrega ${Array.isArray(paymentCardList) && paymentCardList.length > 0 ? 'otro' : 'un'
                } método de pago`}
              textStyles={styles.addButton}
              onPress={() => navigate('AddPaymentMethod', { value: false })}
            />
          </View>
        </View>
      )}

      <RBSheet ref={refRBSheet} height={300} closeOnPressMask={false} customStyles={customStyles}>
        <View style={styles.bottomSheetContent}>
          <Text style={styles.bottomSheetText}>
            {t('payment_method.confirm_delete_card')}
          </Text>
          <PrimaryButton
            title={'Eliminar'}
            buttonStyles={styles.eliminateButton}
            textStyles={styles.buttonText}
            loading={loading}
            loadingColor={colors.whiteColor}
            onPress={() => removePaymentCard()}
          />
          <PrimaryButton
            title={'Cancelar'}
            buttonStyles={styles.cancelButton}
            textStyles={{ ...font(400, 14, colors.primaryColor1) }}
            onPress={() => refRBSheet.current.close()}
          />
        </View>
      </RBSheet>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundColor,
    paddingTop: hp(40),
  },
  contentContainer: {
    flex: 1,
    paddingBottom: hp(50),
    paddingHorizontal: wp(17),
  },
  cardBackground: {
    height: hp(250),
    width: '100%',
    borderRadius: pixel(24),
    overflow: 'hidden',
    justifyContent: 'space-around',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: wp(30),
  },
  trashIconContainer: {
    backgroundColor: colors.whiteColor,
    height: pixel(30),
    width: pixel(30),
  },
  cardDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: wp(30),
    // paddingTop: hp(40),
  },
  cardExpiration: {
    width: '50%',
    justifyContent: 'flex-end',
  },
  cardText: {
    ...font(600, 14, colors.whiteColor),
  },
  nequiLogoContainer: {
    borderRadius: pixel(8),
    backgroundColor: colors.boxColor,
    alignItems: 'flex-start',
    paddingVertical: 20,
    marginTop: 10,
  },
  nequiLogo: {
    height: hp(33),
    width: wp(190),
  },
  addButton: {
    ...font(400, 16, colors.primaryColor1),
  },
  bottomSheetContent: {
    alignItems: 'center',
    gap: 20,
    paddingVertical: hp(20),
  },
  bottomSheetText: {
    ...font(600, 16, colors.primaryColor1),
    width: '80%',
    textAlign: 'center',
  },
  eliminateButton: {
    backgroundColor: colors.cancelColor,
  },
  cancelButton: {
    backgroundColor: colors.whiteColor,
    borderWidth: 1,
    borderColor: colors.primaryColor1,
  },
  buttonText: {
    ...font(400, 16, colors.whiteColor),
  },
});

const customStyles = {
  wrapper: {
    backgroundColor: 'rgba(93, 108, 112, 0.7)',
  },
  container: {
    borderTopRightRadius: 12,
    borderTopLeftRadius: 12,
    padding: pixel(20),
  },
  draggableIcon: {
    backgroundColor: colors.whiteColor,
  },
};
