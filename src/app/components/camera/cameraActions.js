import React, { useMemo } from 'react';
import PropTypes from 'prop-types';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome'; //Mujeeb
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons'; //Mujeeb
// utils
import { colors, dimens } from '../../utils';
import { RFValue } from 'react-native-responsive-fontsize';
import { verticalScale } from 'react-native-size-matters';

function CameraActions(props) {
  const { onChangeFlash, takePicture, onFlipCamera, flashMode, launchGallery } = props;
  const flashIcon = useMemo(() => (flashMode ? 'flash' : 'flash-off'), [flashMode]);

  return (
    <View style={styles.actions}>
      <TouchableOpacity onPress={onChangeFlash} style={[styles.capture, styles.smallIcon]}>
        <MaterialCommunityIcons
          name={flashIcon}
          color={colors.whiteColor}
          size={RFValue(25, 800)}
        />
      </TouchableOpacity>
      <TouchableOpacity
        onPress={launchGallery}
        style={[
          styles.capture,
          styles.smallIcon,
          { position: 'absolute', left: verticalScale(58) },
        ]}
      >
        <FontAwesome name="picture-o" color="#FFF" size={RFValue(23, 800)} />
      </TouchableOpacity>
      <TouchableOpacity onPress={takePicture} style={styles.capture} />
      <TouchableOpacity onPress={onFlipCamera} style={[styles.capture, styles.smallIcon]}>
        <MaterialCommunityIcons name="camera-party-mode" color="#FFF" size={RFValue(25, 800)} />
      </TouchableOpacity>
    </View>
  );
}

CameraActions.propTypes = {
  onChangeFlash: PropTypes.func.isRequired,
  flashMode: PropTypes.number.isRequired,
  takePicture: PropTypes.func.isRequired,
  onFlipCamera: PropTypes.func.isRequired,
};

const styles = StyleSheet.create({
  actions: {
    position: 'absolute',
    bottom: 15,
    width: dimens.width,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  capture: {
    flex: 0,
    width: verticalScale(56),
    height: verticalScale(56),
    margin: 10,
    borderWidth: 4,
    borderRadius: verticalScale(50),
    alignSelf: 'center',
    borderColor: '#FFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  smallIcon: {
    backgroundColor: 'rgba(0,0,0, .5)',
    elevation: 0,
    width: verticalScale(42),
    height: verticalScale(42),
    borderWidth: 0,
  },
});

export default CameraActions;
