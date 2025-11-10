import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { colors } from '../../utils';

function FullPageLoading({ size = 'small', styleBox = {}, loaderColor = colors.primaryColor1 }) {
  return (
    <View style={[{ flex: 1, justifyContent: 'center', alignItems: 'center' }, styleBox]}>
      <ActivityIndicator color={loaderColor} size={size} />
    </View>
  );
}

export default FullPageLoading;
