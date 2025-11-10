import React from 'react';
import { ActivityIndicator, View, StyleSheet, Text } from 'react-native';
import { font } from '../../utils';

function PrimaryLoading({ loading, text }) {
  if (!loading) {return null;}
  return (
    <View style={styles.loadingContainer}>
      <ActivityIndicator color={'#fff'} size="large" />
      <Text style={font(400, 20, '#fff')}>{text}</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    position: 'absolute',
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default PrimaryLoading;
