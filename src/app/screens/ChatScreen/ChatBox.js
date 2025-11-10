import React, { useEffect, useState } from 'react';
import { View, TextInput, StyleSheet, ScrollView, Keyboard, KeyboardEvent } from 'react-native';
import Entypo from 'react-native-vector-icons/Entypo'; //Mujeeb
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons'; //Mujeeb
import SendMessage from './SendMessage';
import { colors, hp, IS_ANDROID } from '../../utils';
import { useTranslation } from 'react-i18next';
function ChatBox({ onSendMessage, historyOnly, openCamera, handleFile, meTyping, ...props }) {
  const [isKeyboardOpen, setIsKeyboardOpen] = useState(false);
  const { t } = useTranslation();
  const { callInProgress } = props;
  const [message, setMessage] = useState('');
  function sendMessage() {
    setMessage('');
    onSendMessage(message.trim());
    // meTyping();
  }
  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener('keyboardDidShow', handleKeyboardDidShow);
    const keyboardDidHideListener = Keyboard.addListener('keyboardDidHide', handleKeyboardDidHide);

    // Clean up listeners when component unmounts
    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);

  const handleKeyboardDidShow = (event) => {
    setIsKeyboardOpen(true);
  };

  const handleKeyboardDidHide = (event) => {
    setIsKeyboardOpen(false);
  };
  if (historyOnly) {return null;}
  return (
    <View
      style={[
        { paddingHorizontal: 10, marginVertical: 2 },
        !isKeyboardOpen && { marginBottom: hp(20) },
      ]}
    >
      <ScrollView keyboardShouldPersistTaps="handled" scrollEnabled={false}>
        <View style={[styles.rowCenter, styles.inputContainer]}>
          <View style={[styles.rowCenter, styles.actionContainer]}>
            <Entypo
              name="attachment"
              size={20}
              color="#000"
              style={styles.actionIcon}
              onPress={handleFile}
            />
            <MaterialCommunityIcons
              name="camera"
              size={24}
              color={callInProgress ? '#aaa' : '#000'}
              style={styles.actionIcon}
              onPress={callInProgress ? null : openCamera}
            />
          </View>
          <View style={styles.textInput}>
            <TextInput
              placeholder={t('chatScreen.chatBox_placeholder')}
              value={message}
              style={{ color: '#000' }}
              onChangeText={setMessage}
              autoFocus
              placeholderTextColor={colors.descriptionColor}
              multiline
            />
          </View>
          <SendMessage message={message} sendMessage={sendMessage} />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  inputContainer: {
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
  },
  rowCenter: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ddd',
    borderRadius: 10,
    paddingLeft: 5,
  },
  actionContainer: {
    height: 45,
    borderRadius: 10,
  },
  textInput: {
    justifyContent: 'center',
    height: '100%',
    flex: 1,
    maxHeight: hp(100),
    paddingBottom: IS_ANDROID ? 0 : hp(10),
    paddingTop: IS_ANDROID ? 0 : hp(6),
  },
  actionIcon: {
    marginHorizontal: 5,
  },
});

export default ChatBox;
