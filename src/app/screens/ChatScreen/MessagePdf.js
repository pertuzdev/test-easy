import React from 'react';
import { TouchableOpacity, StyleSheet, Keyboard } from 'react-native';
import Pdf from 'react-native-pdf';

function MessagePdf({ file, setPdfFile }) {

  return (
    <TouchableOpacity
      onPress={() => {
        setPdfFile(file);
        Keyboard.dismiss();
      }}
    >
      <Pdf
        trustAllCerts={false}
        source={{ uri: file }}
        fitWidth={true}
        style={styles.pdf}
        onError={(error) => {
          console.error('pdf error: ', error);
        }}
      />
    </TouchableOpacity>
  );
}
const styles = StyleSheet.create({
  pdf: {
    width: 180,
    height: 150,
  },
});

export default MessagePdf;
