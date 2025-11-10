import React from 'react';
import { StyleSheet, View, Text, ActivityIndicator } from 'react-native';
import { font } from '../../utils';
import MessageImage from './MessageImage';
import MessageVideo from './MessageVideo';
import Time from './Time';
import MessagePdf from './MessagePdf';
import { useTranslation } from 'react-i18next';

const imageTypes = ['image', 'png', 'jpeg', 'jpg', 'heic', 'HEIC'];
const mediaTypes = ['media', 'mp4', 'MP4', 'video'];
const docTypes = ['document', 'pdf', 'application'];
function MediaMessage({ message, isMyMessage, ...props }) {
  const { setImageFile, setPdfFile, setVideoFile } = props;
  const { t } = useTranslation();

  return (
    <View style={{ justifyContent: 'center', alignItems: 'center', marginTop: 5 }}>
      <View style={styles.container}>
        {imageTypes.includes(message?.fileType) && (
          <MessageImage file={message?.file} onPress={() => setImageFile(message?.file)} />
        )}
        {mediaTypes.includes(message?.fileType) && (
          <MessageVideo file={message?.file} onPress={() => setVideoFile(message?.file)} />
        )}
        {docTypes.includes(message?.fileType) && (
          <MessagePdf file={message?.file} setPdfFile={setPdfFile} />
        )}
        <Time time={message.createdAt} />
      </View>
      {message?.status === 'UPLOADING' && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator color="#fff" />
          <Text style={{ ...font(400, 10, '#fff'), marginTop: 5 }}>
            {t('chatScreen.media_message')}
          </Text>
        </View>
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  loadingContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    backgroundColor: 'rgba(0,0,0,0.7)',
    width: '100%',
    height: '100%',
    borderRadius: 5,
  },
  container: {
    width: 250,
    borderColor: 'rgba(0,0,0,0.1)',
    borderWidth: 2,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
export default MediaMessage;
