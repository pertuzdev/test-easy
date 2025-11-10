import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { font } from '../../utils';

function NoResult() {
  const { t } = useTranslation();
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>{t('Error.we_sorry')} :(</Text>
      <Text style={styles.text}>{t('Error.we_dont_have_product')} :) </Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    height: '70%',
    padding: 10,
  },
  heading: {
    ...font(600, 25, '#263238'),
    marginBottom: 20,
    opacity: 0.6,
  },
  text: {
    ...font(600, 15, '#263238'),
    opacity: 0.8,
  },
});

export default NoResult;
