import React from 'react';
import { TouchableOpacity, StyleSheet, Keyboard } from 'react-native';
import Video from 'react-native-video';
import AntDesign from 'react-native-vector-icons/AntDesign';
function MessageVideo({ file, onPress, fullWidth = false, paused = true, onClose = () => {} }) {
  if (typeof file !== 'string') {return null;}
  var style = {
    width: 150,
    height: 150,
    justifyContent: 'center',
    alignItems: 'center',
  };
  if (fullWidth) {
    style = {
      width: '100%',
      height: '100%',
    };
  }
  function handlePress() {
    if (onPress) {
      onPress();
      Keyboard.dismiss();
    }
  }
  return (
    <TouchableOpacity style={style} onPress={handlePress} activeOpacity={1}>
      <Video
        source={{ uri: file }}
        style={styles.video}
        paused={paused}
        ignoreSilentSwitch={'ignore'}
        controls={!paused}
        onEnd={onClose}
        resizeMode={'contain'}
      />
      {paused && (
        <AntDesign
          name="playcircleo"
          size={50}
          color="rgba(0,0,0,0.6)"
          style={{ position: 'absolute' }}
        />
      )}
    </TouchableOpacity>
  );
}
const styles = StyleSheet.create({
  video: {
    width: '100%',
    height: '100%',
  },
});
export default MessageVideo;
