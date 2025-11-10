import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import GenericModal from '../GenericModal';
import { colors, font, hp } from '../../utils';
import { CardIcon } from '../../../assets/icons';
import SelectPaymentMethod from './SelectPaymentMethod';
import {
  addDefaultCard,
  deletePaymentCard,
  getPaymentCards,
} from '../../services/ScreenAPI/PaymentAPI';
import { useDispatch, useSelector } from 'react-redux';
import PrimaryButton from '../PrimaryButton';
import { navigate } from '../../navigation/RouterServices';
import { setAtmCard } from '../../redux/LoginSignup/LoginSignupSlice';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';
import { useTranslation } from 'react-i18next';

export default function SelectCardModal({ isModalVisible, onClose, rbsheetRef, sethideCardModal }) {
  const { t } = useTranslation();
  const [loading, setLoading] = useState();
  const [cardDetails, setCardDetails] = useState([]);
  const dispatch = useDispatch();
  const { token, defaultAtmCard } = useSelector((store) => store.loginSignupReducer);

  async function getAllPaymentCards() {
    setLoading(true);
    try {
      const res = await getPaymentCards({ token });
      setCardDetails(res?.data);
    } catch (error) {
      setLoading(false);
      firebase.crashlytics().log('SelectCardModal failed');
      firebase.crashlytics().recordError(error);
    } finally {
      setLoading(false);
    }
  }

  async function deleteCard(id) {
    setLoading(true);
    try {
      await deletePaymentCard({ token, itemId: id });
      getAllPaymentCards();
    } catch (error) {
      firebase.crashlytics().log('deleteCard() failed');
      firebase.crashlytics().recordError(error);
    } finally {
      setLoading(false);
    }
  }

  async function updateDefaultCard(value) {
    setLoading(true);
    try {
      await addDefaultCard({ token, id: value });
      getAllPaymentCards();
    } catch (error) {
      firebase.crashlytics().log('updateDefaultCard() failed');
      firebase.crashlytics().recordError(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getAllPaymentCards();
  }, [isModalVisible]);

  return (
    <GenericModal
      isVisible={isModalVisible}
      onClose={onClose}
      containerStyle={{
        maxHeight: hp(500),
        minHight: hp(200),
      }}
      containerBox={{ position: 'absolute', bottom: 0 }}
    >
      <View style={styles.mainContainer}>
        <View style={{ alignItems: 'center', marginBottom: 10 }}>
          <CardIcon fill="#000" width={30} height={30} />
          <Text style={font(600, 18, '#000')}>{t('select_card.payment_options')}</Text>
        </View>
        {loading ? (
          <ActivityIndicator />
        ) : Array.isArray(cardDetails) && cardDetails.length > 0 ? (
          <View style={{ paddingBottom: 10 }}>
            <FlatList
              data={cardDetails}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ maxHeight: hp(350) }}
              renderItem={({ item }) => {
                return (
                  <SelectPaymentMethod
                    dataObject={item}
                    checked={defaultAtmCard?.id == item?.id}
                    onPress={() => {
                      dispatch(setAtmCard(item));
                      updateDefaultCard(item?.id);
                      sethideCardModal(false);
                    }}
                    deletePaymentMethod={() => {
                      if (defaultAtmCard?.id == item?.id) {
                        dispatch(setAtmCard());
                      }
                      deleteCard(item?.id);
                    }}
                  />
                );
              }}
            />
          </View>
        ) : (
          <Text style={{ ...font(400, 14, colors.descriptionColor), textAlign: 'center' }}>
            {t('select_card.no_cards_available')}
          </Text>
        )}
        <PrimaryButton
          title={t('select_card.add_new_card')}
          onPress={() => {
            sethideCardModal(false), navigate('AddPaymentMethod', { value: true });
          }}
          buttonStyles={styles.buttonSubmit}
          textStyles={styles.fontStyle}
        />
      </View>
    </GenericModal>
  );
}

const styles = StyleSheet.create({
  iconContainer: {
    alignItems: 'flex-end',
    padding: 20,
  },
  mainContainer: {
    justifyContent: 'center',
    borderBottomColor: '#C9C9C9',
    borderBottomWidth: 1,
    paddingVertical: hp(10),
  },
  buttonSubmit: {
    marginVertical: hp(30),
  },
  fontStyle: {
    ...font(400, 15, colors.primaryColor1),
  },
});
