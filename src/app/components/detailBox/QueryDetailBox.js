import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import PropTypes from 'prop-types'; // Add this line
import { useTranslation } from 'react-i18next';  // Import i18n hook
// Utils
import { colors, font, hp, wp } from '../../utils';
import { CompleteIcon, PendingIcon, CancelledIcon, ScheduledIcon, InactiveIcon } from '../../../assets/icons';
import { navigate } from '../../navigation/RouterServices';

export default function QueryDetailBox({ dataObject, onTap, onPerscriptionTap, onRateTap }) {
  const { t } = useTranslation();  // Use the translation hook
  const isComplete = dataObject?.status === 'complete';
  const isScheduled = dataObject?.status === 'scheduled';
  const isCancelled = dataObject?.status === 'canceled';
  const isAvailable = dataObject?.status === 'pending';
  const isMissingPayment = dataObject?.status === 'to_be_paid';
  const prescription = dataObject?.prescriptions;

  return (
    <TouchableOpacity style={styles.boxContaner} onPress={onTap}>
      <View style={styles.secondBoxStyle}>
        {(() => {
          if (isComplete) {return <CompleteIcon style={styles.statusIconStyle} height={20} width={20} />;}
          if (isCancelled) {return <CancelledIcon style={styles.statusIconStyle} height={20} width={20} />;}
          if (isScheduled) {return <ScheduledIcon style={styles.statusIconStyle} height={20} width={20} />;}
          if (isAvailable) {return <PendingIcon style={styles.statusIconStyle} height={20} width={20} />;}
          return <InactiveIcon style={styles.statusIconStyle} height={20} width={20} />;
        })()}
        <View style={{ gap: 3 }}>
          <View style={styles.nameBoxContanerStyle}>
            <Text numberOfLines={1} ellipsizeMode="tail" style={styles.nameTextStyle}>
              {t('detail_box.consult_name', { consultName: dataObject?.consultName })}
            </Text>
            <View
              style={{
                padding: 4,
                borderRadius: 6,
              }}
            >
              <Text
                style={{
                  ...font(400, 10, colors.descriptionColor),
                }}
              >
                {dataObject?.appointmentDate} {dataObject?.appointmentTime}
              </Text>
            </View>
          </View>
          <View style={styles.descBoxStyle}>
            <Text style={styles.descTextStyle}>
              {dataObject?.doctorName}
              {isAvailable && t('detail_box.no_doctor_assigned')}
            </Text>
          </View>
        </View>
        <View style={styles.buttonContainer}>
          <Text style={styles.costText}>
            {(() => {
              if (isComplete) {return t('detail_box.completed');}
              if (isScheduled) {return t('detail_box.scheduled');}
              if (isCancelled) {return t('detail_box.cancelled');}
              if (isAvailable) {return t('detail_box.assigning');}
              if (isMissingPayment) {return t('detail_box.not_paid');}
              return t('detail_box.not_started');
            })()}
          </Text>
          {isCancelled ? (
            <TouchableOpacity style={styles.buttonStyle3} onPress={() => navigate('ConsultasMedicas1')}>
              <Text style={{ ...font(400, 12, colors.primaryColor1) }}>{t('detail_box.reschedule')}</Text>
            </TouchableOpacity>
          ) : null}
          {isScheduled ? (
            <TouchableOpacity style={styles.buttonStyle} onPress={onPerscriptionTap}>
              <Text style={{ ...font(400, 12, colors.whiteColor) }}>{t('detail_box.view_details')}</Text>
            </TouchableOpacity>
          ) : null}
          {isComplete && prescription?.length >= 1 ? (
            <TouchableOpacity style={styles.buttonStyle} onPress={onPerscriptionTap}>
              <Text style={{ ...font(400, 12, colors.whiteColor) }}>{t('detail_box.view_prescription')} {'>'}</Text>
            </TouchableOpacity>
          ) : null}
          {isComplete && prescription?.length == 0 ? (
            <TouchableOpacity style={styles.buttonStyle2} onPress={onPerscriptionTap}>
              <Text style={{ ...font(400, 12, colors.descriptionColor) }}>{t('detail_box.generating_prescription')}</Text>
            </TouchableOpacity>
          ) : null}
        </View>
        {(() => {
          if (isComplete) {
            if (!dataObject?.rating && prescription?.length >= 1) {
              return (
                <View style={styles.ratingContainer}>
                  <TouchableOpacity style={styles.calificarStyle} onPress={onRateTap}>
                    <Text style={{ ...font(600, 14, colors.primaryColor1) }}>{t('detail_box.rate_consultation')}</Text>
                  </TouchableOpacity>
                </View>
              );
            }
          }
          return null;
        })()}
      </View>
    </TouchableOpacity>
  );
}

QueryDetailBox.propTypes = {
  dataObject: PropTypes.shape({
    status: PropTypes.string,
    prescriptions: PropTypes.array,
    consultName: PropTypes.string,
    appointmentDate: PropTypes.string,
    appointmentTime: PropTypes.string,
    doctorName: PropTypes.string,
    rating: PropTypes.shape({
      consultation_rate: PropTypes.number,
    }),
  }).isRequired,
  onTap: PropTypes.func.isRequired,
  onPerscriptionTap: PropTypes.func.isRequired,
  onRateTap: PropTypes.func.isRequired,
};

const styles = StyleSheet.create({
  calificarStyle: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 5,
  },
  ratingStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },
  boxContaner: {
    width: '100%',
    backgroundColor: colors.boxColor,
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: 15,
    paddingVertical: 7,
    borderRadius: 10,
    gap: 10,
  },
  nameBoxContanerStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 5,
  },
  statusIconStyle: { position: 'absolute', left: -35, top: 10 },
  nameTextStyle: { ...font(600, 14, colors.primaryColor1), width: '60%', fontWeight: 'bold' },
  imageContainer: { height: hp(64), width: wp(64), backgroundColor: 'gray', borderRadius: 10 },
  secondBoxStyle: { flex: 1, backgroundColor: colors.boxColor, gap: 5, marginLeft: wp(30) },
  descBoxStyle: { flexDirection: 'row', justifyContent: 'space-between', gap: 5 },
  descTextStyle: { ...font(400, 12, colors.descriptionColor), width: '70%' },
  ratingContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingVertical: 10,
    marginTop: 5,
    borderTopColor: '#5D6C70',
    borderTopWidth: 0.2,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  buttonStyle: {
    backgroundColor: colors.blueColor,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 65,
  },
  buttonStyle2: {
    backgroundColor: '#E4ECF2',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 65,
  },
  buttonStyle3: {
    backgroundColor: '#80EEC2',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 65,
  },
  costText: { ...font(600, 12, colors.descriptionColor) },
});
