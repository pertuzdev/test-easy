import { Text, TextInput } from 'react-native';

const setFontScaling = (component) => {
  component.defaultProps = component.defaultProps || {};
  component.defaultProps.allowFontScaling = false;
};

export function appFontScaleSettings() {
  setFontScaling(Text);
  setFontScaling(TextInput);
}
