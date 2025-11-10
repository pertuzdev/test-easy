import React from 'react';
import { Text, Linking } from 'react-native'; // Import Linking from react-native
import { font } from '../../utils';

function TextMessage({ message }) {
  const textWithLinks = message.text; // The text content with URLs

  // Function to handle when a URL is pressed
  const handleURLPress = async (url) => {
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      url = 'http://' + url; // Prepend "http://" if no protocol is specified
    }

    const supported = await Linking.canOpenURL(url);

    if (supported) {
      await Linking.openURL(url);
    } else {
      console.warn('Cannot open URL:', url);
    }
  };

  return (
    <Text style={font(400, 16, '#000')}>
      {textWithLinks.split(' ').map((word, index) => {
        if (word.startsWith('http') || word.startsWith('www.')) {
          return (
            <Text
              key={index}
              style={{ color: 'blue', textDecorationLine: 'underline' }}
              onPress={() => handleURLPress(word)}
            >
              {word}{' '}
            </Text>
          );
        }
        return `${word} `;
      })}
    </Text>
  );
}

export default TextMessage;
