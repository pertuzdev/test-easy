import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { colors } from '../../utils';

const LoadingPerticularPage = ({ visible }) => {
  return visible ? (
    <View style={styles.modalContainer}>
      <View style={styles.overlay}>
        <ActivityIndicator size="large" color={colors.primaryColor1} />
      </View>
    </View>
  ) : null;
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlay: {
    padding: 20,
    borderRadius: 10,
  },
});

export default LoadingPerticularPage;
