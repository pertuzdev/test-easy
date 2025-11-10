import React from 'react';
import { FlatList, ImageBackground, StyleSheet, Text, View } from 'react-native';
import { VitalsBackground2 } from '../../../../assets/image';
import { colors, hp, font, wp } from '../../../utils';
import { Blood, HeartRate, Lungs, Oxygen, Stress } from '../../../../assets/icons';
import { PrimaryButton } from '../../../components';
import { useTranslation } from 'react-i18next';
import { goBack, navigate } from '../../../navigation/RouterServices';

export default function VitalResults({ route }) {
  const dataRoute = route.params.data;
  const { bpm, oxygen, rr, stressStatus, bp } = dataRoute;
  const { t } = useTranslation();

  const data = [
    { id: 1, icon: <Lungs />, heading: 'Frecuencia Respiratoria', reading: `${rr} RPM` },
    { id: 2, icon: <Stress />, heading: 'Estres', reading: stressStatus },
    { id: 3, icon: <HeartRate />, heading: 'Ritmo Cardiaco', reading: `${bpm} BPM` },
    { id: 4, icon: <Oxygen />, heading: 'Oxigeno', reading: `${oxygen} %` },
    { id: 5, icon: <Blood />, heading: 'Presion Sanguinea', reading: bp },
  ];

  return (
    <ImageBackground source={VitalsBackground2} style={styles.backgroundImage}>
      <View style={styles.container}>
        <Text style={styles.title}>{t('vitals.results')}</Text>
        <FlatList
          data={data}
          numColumns={3}
          contentContainerStyle={styles.flatListContainer}
          renderItem={({ item }) => (
            <View style={styles.resultItem}>
              <View>{item.icon}</View>
              <Text style={styles.resultHeading}>{item.heading}</Text>
              <Text style={styles.resultReading}>{item.reading}</Text>
            </View>
          )}
        />

        <PrimaryButton
          onPress={() => navigate('VitalDashboard')}
          title={t('primary_Button.history')}
        />
        <PrimaryButton
          onPress={() => {
            goBack();
          }}
          title={t('primary_Button.salir')}
          buttonStyles={styles.cancelButton}
          textStyles={styles.cancelButtonText}
        />
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    paddingTop: hp(40),
  },
  container: {
    alignItems: 'center',
    justifyContent: 'flex-end',
    position: 'absolute',
    bottom: hp(100),
    paddingHorizontal: wp(16),
    gap: hp(24),
  },
  title: {
    ...font(600, 28, colors.whiteColor),
  },
  flatListContainer: {
    alignItems: 'center',
    gap: 8,
    marginBottom: hp(80),
  },
  resultItem: {
    alignItems: 'center',
    backgroundColor: colors.whiteColor,
    padding: 9,
    borderWidth: 1,
    borderColor: colors.descriptionColor,
    borderRadius: 8,
    gap: 4,
    marginHorizontal: 2,
  },
  resultHeading: {
    ...font(400, 12, colors.primaryColor1),
  },
  resultReading: {
    ...font(600, 20, colors.blueColor),
  },
  cancelButton: {
    backgroundColor: colors.whiteColor,
    borderWidth: 1,
    borderColor: colors.primaryColor1,
  },
  cancelButtonText: {
    ...font(400, 16, colors.primaryColor1),
  },
});
