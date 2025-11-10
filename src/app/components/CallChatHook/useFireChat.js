import { useContext, useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { CallChatContext } from './store';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';

export default function useFireChat(appointmentId) {
  const { userData: user } = useSelector((store) => store.loginSignupReducer);
  const { isInit, chatApp, chatDatabase } = useContext(CallChatContext);
  const userType = 'patient';
  const chatSession = 'chats/appointment' + appointmentId + '/messages';
  const [messages, setMessages] = useState(null);
  const [newChatMessage, setNewChatMessage] = useState(false);
  let OnlineIntervalId;

  const formattedMessages = useMemo(
    () =>
      messages &&
      Object.entries(messages)
        .map(([key, value]) => ({ ...value, key }))
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
    [messages]
  );

  const messagesRef = chatDatabase().ref(chatSession);
  useEffect(() => {
    if (chatApp && !messages) {
      messagesRef.once('value', (snapshot) => {
        setMessages(snapshot.val());
      });
    }
  }, [chatApp, messages]);

  useEffect(() => {
    const onValueChange = messagesRef.on('value', (snapshot) => {
      if (messages !== snapshot.val()) {
        setNewChatMessage(true);
        setMessages(snapshot.val());
      }
    });
    return () => messagesRef.off('value', onValueChange);
  }, []);

  function createMessageObject(text) {
    return {
      text: text,
      createdAt: new Date().toISOString(),
      user: {
        id: user.id,
        fullName: user.full_name,
        avatar: user.avatar,
        email: user.email,
        type: userType,
      },
      read: true,
    };
  }

  function createMediaMessageObject(url, fileType) {
    return {
      text: url,
      createdAt: new Date().toISOString(),
      user: {
        id: user.id,
        fullName: user.full_name,
        avatar: user.avatar,
        email: user.email,
        type: userType,
      },
      read: true,
      file: url,
      fileType,
    };
  }

  async function sendTextMessage(text, type = null) {
    try {
      const messageData = type ? createMediaMessageObject(text, type) : createMessageObject(text);
      const newMessageKey = messagesRef.push().key;
      await chatDatabase().ref(chatSession + '/' + newMessageKey).update(messageData);
    } catch (error) {
      firebase.crashlytics().log('🚀 ~ file: useFireChat.js:115 ~ sendTextMessage ~ error');
      firebase.crashlytics().recordError(error);
    }
  }

  async function deleteMessage(_id) {
    await messagesRef.child(chatSession + '/' + _id).remove();
  }

  useEffect(() => {
    OnlineIntervalId = setInterval(() => {
      setNewChatMessage(false);
    }, 3 * 60 * 1000);
    return () => clearInterval(OnlineIntervalId);
  });

  return {
    chatOnline: Boolean(isInit),
    messages: formattedMessages,
    newChatMessage,
    sendTextMessage,
    deleteMessage,
  };
}

