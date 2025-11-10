import { colors } from '../../utils';

// TO DO
const callMessages = {
  CALL_INITIATED: { text: 'inició la llamada a las', icon: 'video', color: colors.secondaryColor2 },
  CALL_DISCONNECT: {
    text: 'desconectada la llamada a las',
    icon: 'video-slash',
    color: 'red',
  },
  CALL_REJECTED: {
    text: 'rechazada la llamada a las',
    icon: 'video-slash',
    color: 'red',
  },
  CALL_TIMEOUT: {
    text: 'llamada perdida a las',
    icon: 'video-slash',
    color: 'red',
  },
};

export function isCallMessage(message) {
  return Object.keys(callMessages).includes(message?.text);
}
export default callMessages;
