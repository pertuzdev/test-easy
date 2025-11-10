import React from 'react';
import Ionicons from 'react-native-vector-icons/Ionicons'; //Mujeeb
function MessageStatus({ message, isMyMessage }) {
  if (isMyMessage) {return null;}
  return (
    <>
      {message.received ? (
        <Ionicons name="checkmark-done" size={14} color="#4FB6EC" />
      ) : message.sent ? (
        <Ionicons name="checkmark" size={14} color="#aaa" />
      ) : null}
    </>
  );
}

export default MessageStatus;
