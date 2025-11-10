import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import dayjs from 'dayjs';
import CallMessage from './CallMessage';
import TextMessage from './TextMessage';
import { isCallMessage } from './callMessages';
import MessageStatus from './MessageStatus';
import MediaMessage from './MediaMessage';
import { useSelector } from 'react-redux';
import { hp } from '../../utils';

function Message({ message, ...props }) {
  const { userData } = useSelector((store) => store.loginSignupReducer);
  const isMyMessage = message?.user?.id !== userData?.id;
  const itemStyle = isMyMessage ? styles.messageIn : styles.messageOut;
  const itemStyleMedia = isMyMessage ? styles.mediaMessageIn : styles.mediaMessageOut;
  const time = dayjs(message.createdAt).format('hh:mm A');

  if (isCallMessage(message)) {
    return <CallMessage message={message} />;
  }

  if (message?.fileType) {
    return (
      <View key={message.key} style={itemStyleMedia}>
        <MediaMessage message={message} {...props} />
      </View>
    );
  }
  return (
    <View key={message.key} style={[styles.item, itemStyle]}>
      <View style={styles.messageContainer}>
        <TextMessage message={message} />
        <View style={styles.dateContainer}>
          <Text style={styles.time}>{time}</Text>
          <MessageStatus message={message} isMyMessage={isMyMessage} />
        </View>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  dateContainer: {
    justifyContent: 'flex-end',
    alignItems: 'center',
    flexDirection: 'row',
    marginTop: 2,
  },
  messageContainer: {
    maxWidth: '80%',
    padding: 10,
    paddingBottom: 5,
  },
  messageIn: {
    alignSelf: 'flex-start',
    backgroundColor: '#DFEAFF',
    borderBottomEndRadius: 10,
  },
  messageOut: {
    alignSelf: 'flex-end',
    backgroundColor: '#D9D9D9',
    borderBottomStartRadius: 10,
  },
  mediaMessageIn: {
    alignSelf: 'flex-start',
    paddingBottom: hp(7),
  },
  mediaMessageOut: {
    alignSelf: 'flex-end',
    paddingBottom: hp(7),
  },

  time: {
    fontSize: 10,
    color: '#aaa',
    marginRight: 5,
  },
  item: {
    flex: 1,
    flexDirection: 'row',
    // borderRadius: 10,
    borderTopStartRadius: 10,
    borderTopEndRadius: 10,
    marginBottom: 5,
    maxWidth: '80%',
  },
});

export default Message;
