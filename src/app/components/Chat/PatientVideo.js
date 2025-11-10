import { OTPublisher } from 'opentok-react-native';
import React from 'react';
import { Text } from 'react-native';
import { font } from '../../utils';
import { useSelector } from 'react-redux';
function PatientVideo({ audioMute, videoMute, switchCamera }) {
  const { userData } = useSelector((store) => store.loginSignupReducer);
  return (
    <>
      <OTPublisher
        style={{ width: '100%', height: '100%' }}
        properties={{
          publishAudio: !audioMute,
          publishVideo: !videoMute,
          showControls: false,
          cameraPosition: switchCamera,
          name: userData?.full_name,
        }}
      />
      <Text style={{ ...font(600, 10, '#fff'), position: 'absolute', padding: 5 }}>
        {userData?.full_name}
      </Text>
    </>
  );
}

export default PatientVideo;
