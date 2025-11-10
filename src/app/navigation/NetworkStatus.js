import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Image } from 'react-native';
import NetInfo from '@react-native-community/netinfo';
// assets
import { NoInternet } from '../../assets/image';
// utils
import { wp, colors } from '../utils';

import analytics from '@react-native-firebase/analytics';

const NetworkStatus = ({ children }) => {
  const [isConnected, setIsConnected] = useState(true);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      setIsConnected(state.isConnected);

      // Registra un evento en Google Analytics si la conexión es inestable
      if (!state.isConnected) {
        analytics().logEvent('connection_instable', {
          description: 'Internet is not stable',
        });
      }
      // Monitorea la calidad de la conexión
      if (state.details) {
        const { downlink, effectiveType } = state.details;
        if (downlink < 1 || effectiveType === '2g') {
          analytics().logEvent('connection_quality', {
            quality: 'poor',
            downlink,
            effectiveType,
          });
        } else {
          analytics().logEvent('connection_quality', {
            quality: 'good',
            downlink,
            effectiveType,
          });
        }
      }
    });

    return () => {
      unsubscribe();
    };
  }, []);

  return (
    <View style={style.flexContainer}>
      {!isConnected && (
        <View style={style.containerStyle}>
          <Image source={NoInternet} style={style.imageStyle} />
        </View>
      )}
      {isConnected && children}
    </View>
  );
};

export default NetworkStatus;

const style = StyleSheet.create({
  containerStyle: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.whiteColor,
  },
  flexContainer: { flex: 1 },
  imageStyle: {
    marginTop: wp(30),
    height: '60%',
    width: '80%',
    resizeMode: 'contain',
  },
});
