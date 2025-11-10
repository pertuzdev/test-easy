import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import dayjs from 'dayjs';
import { font } from '../../utils';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5'; //Mujeeb
import callMessages from './callMessages';

function CallMessage({ message }) {
  const callTime = dayjs(message.createdAt).format('hh:mm A');
  const callMessage = callMessages[message?.text];
  return (
    <View style={styles.content}>
      <FontAwesome5
        name={callMessage.icon}
        size={10}
        style={styles.icon}
        color={callMessage.color}
      />
      <Text style={styles.text}>
        {callMessage.text} {callTime}
      </Text>
    </View>
  );
}
const styles = StyleSheet.create({
  content: {
    marginVertical: 2,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f3f3f3',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
  },
  icon: { marginHorizontal: 5, marginTop: 2 },
  text: {
    ...font(500, 10),
    paddingHorizontal: 2,
  },
});

export default CallMessage;
