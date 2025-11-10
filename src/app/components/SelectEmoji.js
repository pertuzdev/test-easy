import { StyleSheet } from 'react-native';
import { Angry, Happy, Normal, Sad, Stressed } from '../../assets/icons';

export default function SelectEmoji({ type }) {
  const counter = null;
  switch (type) {
    case 'Happy':
      counter = Happy;
    case 'Sad':
      counter = Sad;
    case 'Stressed':
      counter = Stressed;
    case 'Angry':
      counter = Angry;
    case 'Normal':
      counter = Normal;
    default:
      break;
  }
  return counter;
}
