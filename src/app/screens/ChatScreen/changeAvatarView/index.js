import React, { useState, useEffect } from 'react';
import { View, Image, Text, StyleSheet, BackHandler, Touchable, Modal } from 'react-native';

// Components

// Utils
import { dimens } from '../../../utils';
import Actions from './actions';
import { RFValue } from 'react-native-responsive-fontsize';
import Camera from '../../../components/camera';

function ChangeAvatarView({ closeCamera, onChangeAvatar, title = 'Cambiar foto de perfil' }) {
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    const onBackPress = () => {
      if (selectedImage) {
        onCancelImage();
      } else {
        closeCamera();
      }
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      onBackPress,
    );

    return () => backHandler.remove();
  }, [selectedImage]);

  const onCancelImage = () => setSelectedImage(null);
  const onSelectImage = () => {
    closeCamera();
    onChangeAvatar({
      uri: `file://${selectedImage}`,
      name: new Date().toISOString(),
      type: 'image/jpeg',
    });
    setSelectedImage(null);
  };

  if (selectedImage) {
    return (
      <Modal>
        <View style={styles.container}>
          <Text style={styles.title}>{title}</Text>
          <View style={styles.preview}>
            <Image style={styles.image} source={{ uri: `file://${selectedImage}` }} />
          </View>
          <Actions onCancelImage={onCancelImage} onSelectImage={onSelectImage} />
        </View>
      </Modal>
    );
  }

  return <Camera onClose={closeCamera} onSelectImage={setSelectedImage} />;
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center' },
  title: {
    fontSize: RFValue(20, 800),
    color: '#000',
    textAlign: 'center',
    marginVertical: 12,
  },
  preview: { alignItems: 'center', marginVertical: 24 },
  image: {
    borderRadius: 12,
    backgroundColor: '#eee',
    width: dimens.width * 0.75,
    height: dimens.width * 0.75 + 50,
  },
});

export default ChangeAvatarView;
