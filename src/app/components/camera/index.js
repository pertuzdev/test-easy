import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import PropTypes from 'prop-types';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { launchImageLibrary } from 'react-native-image-picker';
import { RFValue } from 'react-native-responsive-fontsize';
import CameraActions from './cameraActions';
import useCamera from './useCamera';
import { Camera as VisionCamera, useCameraDevice, useCameraPermission } from 'react-native-vision-camera';
import { notify } from '../../utils/notifications';
import { useTranslation } from 'react-i18next';

function Camera(props) {
  const cameraRef = useRef();
  const { t } = useTranslation();
  const { hasPermission, requestPermission } = useCameraPermission();
  const { onSelectImage, onClose } = props;
  const [canRenderCamera, setCanRenderCamera] = useState(false);

  const {
    state: { type, flashMode },
    operations: { onFlipCamera, onChangeFlash },
  } = useCamera();

  const device = useCameraDevice(type);

  useEffect(() => {
    const setup = async () => {
      if (!hasPermission) {
        await requestPermission();
      }

      if (!device) {
        notify({
          title: t('camera.no_device_found'),
          description: t('camera.no_device_found_description'),
          type: 'error',
        });
      } else if (hasPermission) {
        setCanRenderCamera(true);
      }
    };

    setup();
  }, [device, hasPermission]);

  const launchGallery = () => {
    const options = {
      storageOptions: {
        skipBackup: true,
        path: 'images',
      },
    };

    launchImageLibrary(options, (res) => {
      if (res.assets) {
        const file = res.assets[0];
        if (file?.fileSize / (1000 * 1000) > 5) {
          alert('La imagen pesa más de 5 MB');
        } else {
          onSelectImage(file.uri);
        }
      }
    });
  };

  const takePicture = async () => {
    if (cameraRef?.current) {
      const data = await cameraRef.current.takePhoto({ flash: flashMode });
      onSelectImage(data.path);
    }
  };

  const closeIcon = () => (
    <MaterialCommunityIcons
      size={RFValue(28, 800)}
      name="close"
      color="#FFF"
      onPress={onClose}
      style={styles.close}
    />
  );

  return (
    <View style={styles.container}>
      {canRenderCamera && device && (
        <VisionCamera
          ref={cameraRef}
          style={StyleSheet.absoluteFill}
          device={device}
          isActive={true}
          photo={true}
        />
      )}
      {closeIcon()}
      <CameraActions
        flashMode={flashMode}
        takePicture={takePicture}
        onFlipCamera={onFlipCamera}
        onChangeFlash={onChangeFlash}
        launchGallery={launchGallery}
      />
    </View>
  );
}

Camera.propTypes = {
  onClose: PropTypes.func.isRequired,
  onSelectImage: PropTypes.func.isRequired,
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    elevation: 5,
    flexDirection: 'column',
    backgroundColor: '#000',
  },
  close: {
    top: 35,
    right: 12,
    padding: 7,
    zIndex: 12,
    elevation: 12,
    borderRadius: 24,
    textAlign: 'center',
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,.7)',
  },
});

export default Camera;
