import React from 'react';
import { StyleSheet } from 'react-native';
import Ripple from 'react-native-material-ripple';
import Feather from 'react-native-vector-icons/Feather'; //Mujeeb

function SendMessage({ message, sendMessage }) {
  // EAS-1673
  if (!message || !message.trim()) {return null;}
  return (
    <Ripple style={styles.btn} onPress={sendMessage}>
      <Feather name="send" size={24} color="black" style={styles.actionIcon} />
    </Ripple>
  );
}
const styles = StyleSheet.create({
  actionIcon: {
    marginTop: 3,
    marginRight: 15,
  },
  btn: { height: 45, justifyContent: 'center', alignItems: 'center' },
});

export default SendMessage;
