import React from 'react';
import { StyleSheet } from 'react-native';
import { ErrorToast, InfoToast, SuccessToast } from 'react-native-toast-message';
import colors from './colors';
import font from './font';

const toastConfig = {
  error: (props) => (
    <ErrorToast
      text1Style={styles.text1Style}
      text2Style={styles.text2Style}
      style={styles.styles}
      contentContainerStyle={[styles.contentContainerStyle, styles.error]}
      text1NumberOfLines={10}
      text2NumberOfLines={10}
      {...props}
    />
  ),
  success: (props) => (
    <SuccessToast
      text1Style={styles.text1Style}
      text2Style={styles.text2Style}
      text1NumberOfLines={10}
      text2NumberOfLines={10}
      style={styles.styles}
      contentContainerStyle={[styles.contentContainerStyle, styles.success]}
      {...props}
    />
  ),
  info: (props) => (
    <InfoToast
      text1Style={styles.text1Style}
      text2Style={styles.text2Style}
      style={styles.styles}
      text1NumberOfLines={10}
      text2NumberOfLines={10}
      contentContainerStyle={[styles.contentContainerStyle, styles.info]}
      {...props}
    />
  ),
};

const styles = StyleSheet.create({
  styles: {
    borderLeftWidth: 0,
    height: undefined,
  },
  contentContainerStyle: {
    borderLeftWidth: 8,
    borderRadius: 7,
    paddingVertical: 10,
  },
  error: {
    borderColor: '#FF2400',
  },
  success: {
    borderColor: '#2dd36f',
  },
  info: {
    borderColor: '#246EE9',
  },
  text1Style: {
    ...font(800, 15, colors.primaryColor1),
  },
  text2Style: {
    ...font(800, 13, '#333'),
  },
});
export default toastConfig;
