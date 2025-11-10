import React from 'react';
import { TouchableOpacity, StyleSheet, Image, Keyboard } from 'react-native';
function MessageImage({ file, onPress, fullWidth = false }) {
  if (typeof file !== 'string') {return null;}
  var style = { width: 150, height: 150 };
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
      <Image source={{ uri: file }} style={styles.image} resizeMode={'contain'} />
    </TouchableOpacity>
  );
}
const styles = StyleSheet.create({
  image: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
export default MessageImage;
