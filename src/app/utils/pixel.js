import {RFValue} from 'react-native-responsive-fontsize';

function pixel(value) {
  // return RFPercentage((1.3 * value) / 9);
  return RFValue(value, 844);
}

export default pixel;
