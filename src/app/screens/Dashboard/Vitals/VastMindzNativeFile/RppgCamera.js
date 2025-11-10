import { View, requireNativeComponent, Platform } from 'react-native';

const settings = {
    name: 'RCTWheelPicker',
    propTypes: {
        ...View.propTypes,
    },
};

var customView =
    Platform.OS === 'android'
        ? requireNativeComponent('RCTRppgCamera', settings)
        : requireNativeComponent('RPPGCameraView');
export default customView;
