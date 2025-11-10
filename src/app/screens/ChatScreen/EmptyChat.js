import React from 'react';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { View, Text, StyleSheet } from 'react-native';
import { font, colors } from '../../utils';
import { useTranslation } from 'react-i18next';
function EmptyChat({ loading }) {
  const { t } = useTranslation();
  if (loading) {return null;}
  return (
    <View style={styles.container}>
      <AntDesign name="message1" size={100} color={colors.primaryColor1} />
      <Text style={styles.text}>{t('chatScreen.empty_chat')}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  },
  text: { ...font(600, 18, '#000'), marginTop: 10 },
});

export default EmptyChat;
