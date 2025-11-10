import React from 'react';
import { StyleSheet, View } from 'react-native';
import Pdf from 'react-native-pdf';
import { hp, wp, pixel } from '../../utils';
import MessageImage from './MessageImage';
import MessageVideo from './MessageVideo';
import { PrimaryButton } from '../../components';

function ViewMediaMessage({ pdfFile, videoFile, imageFile, onClose }) {
  return (
    <View style={styles.mainContainer}>
      <View style={styles.container}>
        {!!imageFile && <MessageImage file={imageFile} fullWidth />}
        {!!videoFile && (
          <MessageVideo file={videoFile} fullWidth paused={false} onClose={onClose} />
        )}
        {!!pdfFile && (
          <Pdf
            trustAllCerts={false}
            source={{ uri: pdfFile }}
            fitWidth={true}
            style={{ width: '100%', height: '100%' }}
            onError={(error) => {
              console.error('View media message: ', error);
            }}
          />
        )}
        <PrimaryButton
          title="Cerrar"
          onPress={onClose}
          buttonStyles={{
            width: undefined,
            paddingHorizontal: wp(20),
            height: hp(30),
            marginTop: hp(10),
          }}
        />
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  mainContainer: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    paddingBottom: hp(20),
    backgroundColor: '#000',
  },
  container: {
    width: '100%',
    flex: 1,
    backgroundColor: '#000',
    padding: pixel(20),
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: pixel(30),
    paddingBottom: hp(30),
  },
});

export default ViewMediaMessage;
