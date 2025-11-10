import { useState } from 'react';
import { Camera } from 'react-native-vision-camera';

const useCamera = () => {
  const [type, setType] = useState('back');
  const [flashMode, setFlashMode] = useState('off'); // Puede ser: 'off' | 'on' | 'auto'

  const onFlipCamera = () => {
    setType((prev) => (prev === 'back' ? 'front' : 'back'));
  };

  const onChangeFlash = () => {
    setFlashMode((prev) => {
      if (prev === 'off') {return 'on';}
      if (prev === 'on') {return 'auto';}
      return 'off';
    });
  };

  return {
    state: {
      type,
      flashMode,
    },
    operations: {
      onFlipCamera,
      onChangeFlash,
    },
  };
};

export default useCamera;
