import React from 'react';
import PropTypes from 'prop-types';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { colors, COMPANY_TYPE, font, hp, ORDER_STATUS, pixel, wp } from '../../utils';
import { CompleteIcon, ProgressIcon, CancelledIcon, ScheduledIcon } from '../../../assets/icons';

export default function BillBoxItem({
  dataObject,
  onTap,
  onRateTap,
}) {
  const status = dataObject?.item?.status;
  const isProduct = [
    COMPANY_TYPE.PHARMACY,
    COMPANY_TYPE.WELLNESS_PRODUCT,
    COMPANY_TYPE.LABORATORY,
    COMPANY_TYPE.COUPONS,
  ].includes(dataObject?.item?.company?.type);
  const { t } = useTranslation();

  return (
    <TouchableOpacity onPress={onTap}>
      <View style={{
        backgroundColor: colors.boxColor,
        padding: 12,
        borderRadius: 12,
      }}>
        <View style={styles.itemsContainer}>
          <View style={{
            flex: 1,
            flexDirection: 'column',
            justifyContent: 'flex-start',
            height: '100%',
          }}>
            {status === ORDER_STATUS.CANCELED &&
              <CancelledIcon height={pixel(24)} width={pixel(24)} />}

            {[
              ORDER_STATUS.PAID,
              ORDER_STATUS.ON_THE_WAY,
              ORDER_STATUS.READY,
            ].includes(status) &&
              isProduct &&
              <ProgressIcon height={pixel(24)} width={pixel(24)} />}

            {status === ORDER_STATUS.DELIVERED &&
              <CompleteIcon height={pixel(24)} width={pixel(24)} />}

            {!isProduct && [
              ORDER_STATUS.PAID,
              ORDER_STATUS.ON_THE_WAY,
              ORDER_STATUS.READY,
            ].includes(status) && (
                <ScheduledIcon height={pixel(24)} width={pixel(24)} />
              )}

          </View>
          <View style={{
            flex: 6,
            flexDirection: 'column',
            justifyContent: 'space-between',
            height: pixel(64),
          }}>
            <Text numberOfLines={1} ellipsizeMode="tail" style={styles.nameTextStyle}>
              {dataObject?.categoryName}
            </Text>
            <Text style={styles.descTextStyle}>
              {dataObject?.shopName}
            </Text>
            <Text style={{ ...font(600, 12, colors.descriptionColor) }}>
              {[
                ORDER_STATUS.PAID,
                ORDER_STATUS.ON_THE_WAY,
                ORDER_STATUS.READY,
              ].includes(status) && t('activity.in_process')}
              {status === ORDER_STATUS.CANCELED && t('activity.canceled')}
              {status === ORDER_STATUS.DELIVERED && t('activity.complete')}
            </Text>
          </View>
          <View style={{
            flex: 3,
            flexDirection: 'column',
            justifyContent: 'space-between',
            height: pixel(64),
          }}>
            <Text style={{
              ...font(400, 10, colors.descriptionColor),
            }}>
              {dataObject?.appointmentDate} {dataObject?.appointmentTime}
            </Text>
            {[
              ORDER_STATUS.PAID,
              ORDER_STATUS.ON_THE_WAY,
              ORDER_STATUS.READY,
              ORDER_STATUS.DELIVERED,
            ].includes(status) && (
                <TouchableOpacity style={styles.buttonStyle} onPress={onTap}>
                  <Text style={{
                    textAlign: 'center',
                    ...font(400, 12, colors.whiteColor),
                  }}>{t('activity.your_invoice')}{' '}{'>'}</Text>
                </TouchableOpacity>
              )}
          </View>
        </View>

        {[ORDER_STATUS.DELIVERED].includes(status) &&
          isProduct &&
          Array.isArray(dataObject.item?.ratings) &&
          dataObject.item?.ratings.length === 0 && (
            <>
              <View style={{ borderBottomWidth: (0.5), borderColor: colors.descriptionColor, marginTop: 5 }} />
              <View style={styles.ratingContainer}>
                <TouchableOpacity
                  style={{
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexDirection: 'row',
                    gap: 5,
                  }}
                  onPress={onRateTap}
                >
                  <Text style={styles.costText}>{t('activity.rate_appointment')}</Text>
                </TouchableOpacity>
              </View>
            </>
          )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  itemsContainer: {
    flex: 1,
    alignItems: 'center',
    flexDirection: 'row',
  },
  nameBoxContanerStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 5,
  },
  statusIconStyle: { position: 'absolute', left: -35, top: 10 },
  nameTextStyle: {
    ...font(600, 12, colors.primaryColor1),
    fontWeight: 'bold',
  },
  imageContainer: { height: hp(64), width: wp(64), backgroundColor: 'gray', borderRadius: 10 },
  secondBoxStyle: { flex: 1, backgroundColor: colors.boxColor },
  descBoxStyle: { flexDirection: 'row', justifyContent: 'space-between', gap: 5 },
  descTextStyle: { ...font(400, 12, colors.descriptionColor) },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  ratingContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 5,
  },
  buttonStyle: {
    backgroundColor: colors.blueColor,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 65,
  },
  costText: {
    ...font(600, 14, colors.primaryColor1),
  },
});

BillBoxItem.propTypes = {
  dataObject: PropTypes.shape({
    item: PropTypes.shape({
      status: PropTypes.number,
      company: PropTypes.shape({
        type: PropTypes.number,
      }),
      ratings: PropTypes.array,
    }),
    categoryName: PropTypes.string,
    shopName: PropTypes.string,
    appointmentDate: PropTypes.string,
    appointmentTime: PropTypes.string,
  }),
  onTap: PropTypes.func,
  onRateTap: PropTypes.func,
};
