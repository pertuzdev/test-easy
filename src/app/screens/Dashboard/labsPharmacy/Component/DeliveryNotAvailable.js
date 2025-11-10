import React from 'react';
import { Modal, Text, StyleSheet, View, Image } from 'react-native';
import { hp, wp, pixel, font, colors } from '../../../../utils';
import { deliveryTimings } from '../../../../utils/checkDeliveryAvailable';
import { useSelector } from 'react-redux';
import { PrimaryButton } from '../../../../components';
import { DeliveryClose } from '../../../../../assets/image';
import { useTranslation } from 'react-i18next';

function DeliveryNotAvailable({ visibile, onClose, onContinue }) {
  const { t } = useTranslation();
  const { userData } = useSelector((store) => store.loginSignupReducer);
  const tmz = userData?.timezone;

  const { startTime, endTime } = deliveryTimings[tmz] || {};

  return (
    <Modal visible={visibile} transparent>
      <View style={styles.main_modal_container}>
        <View style={styles.modal_container}>
          <View style={styles.image}>
            <Image source={DeliveryClose} resizeMode="contain" style={styles.image} />
          </View>
          <Text style={styles.time}>
            {t('delivery_not_available.time_message', { startTime, endTime })}
          </Text>
          <Text style={styles.info}>
            {t('delivery_not_available.company_closed_message')}
          </Text>
          {onContinue ? (
            <Text style={font(500, 16)}>{t('delivery_not_available.continue_message')}</Text>
          ) : null}
          <View style={styles.btnContainer}>
            <PrimaryButton
              title={onContinue ? t('delivery_not_available.no_button') : t('delivery_not_available.close_button')}
              buttonStyles={styles.btn}
              textStyles={styles.btnText}
              onPress={onClose}
            />
            {onContinue ? (
              <PrimaryButton
                title={t('delivery_not_available.yes_continue_button')}
                buttonStyles={[styles.btn, { backgroundColor: colors.cancelSecondaryColor }]}
                textStyles={[styles.btnText, { color: '#fff' }]}
                onPress={onContinue}
              />
            ) : null}
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  info: {
    ...font(500, 16),
    textAlign: 'center',
    marginVertical: 10,
  },
  time: {
    ...font(600, 20),
    textAlign: 'center',
    marginTop: -10,
  },
  image: {
    width: pixel(150),
    height: pixel(150),
  },
  btnContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: hp(10),
  },
  btn: {
    maxWidth: '45%',
    height: hp(35),
    paddingHorizontal: wp(20),
    marginTop: hp(20),
    borderRadius: pixel(20),
  },
  btnText: { ...font(500, 14, '#fff') },
  main_modal_container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.1)',
  },
  modal_container: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    width: '90%',
    paddingHorizontal: 20,
    paddingVertical: 30,
    borderRadius: 10,
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 5,
    elevation: 5,
  },
});

export default DeliveryNotAvailable;
