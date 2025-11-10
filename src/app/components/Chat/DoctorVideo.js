import React from 'react';
import { OTSubscriber } from 'opentok-react-native';

function DoctorVideo({ eventHandlers }) {
  return <OTSubscriber style={{ width: '100%', height: '100%' }} eventHandlers={eventHandlers} />;
}

export default DoctorVideo;
