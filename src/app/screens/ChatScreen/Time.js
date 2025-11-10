import React from 'react';
import dayjs from 'dayjs';
import LinearGradient from 'react-native-linear-gradient';
import { Text, StyleSheet } from 'react-native';
function Time({ time }) {
  return (
    <LinearGradient colors={['transparent', 'rgba(0, 0, 0, 0.3)']} style={styles.gradient}>
      <Text style={styles.time}>{dayjs(time).format('hh:mm A')}</Text>
    </LinearGradient>
  );
}
const styles = StyleSheet.create({
  gradient: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    left: 0,
    justifyContent: 'flex-end',
    padding: 10,
    borderRadius: 3,
  },
  time: {
    fontSize: 10,
    color: '#fff',
    position: 'absolute',
    bottom: 1,
    right: 1,
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: 5,
  },
});

export default Time;
