import React from 'react';
import PropTypes from 'prop-types';
import { TouchableOpacity, ImageBackground, Text, StyleSheet } from 'react-native';
import { colors, font, hp, wp } from '../../../utils';

const ImageServiceBtn = ({ item, onClickButton }) => {
  return (
    <TouchableOpacity
      onPress={() => {
        onClickButton(item);
      }}
    >
      <ImageBackground source={item.imageSource} style={styles.backgroundImage}>
        <Text
          style={{
            ...font(600, 12, item.color ? item.color : colors.whiteColor),
            width: '90%',
          }}
        >
          {item.text}
        </Text>
      </ImageBackground>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  backgroundImage: {
    height: hp(180),
    width: wp(110),
    marginRight: 12,
    marginVertical: 7.5,
    borderRadius: 10,
    paddingLeft: 7.5,
    paddingRight: 3,
    paddingVertical: 5,
    flexDirection: 'row',
    justifyContent: 'space-between',
    overflow: 'hidden',
  },
});
ImageServiceBtn.propTypes = {
  item: PropTypes.shape({
    imageSource: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    text: PropTypes.string.isRequired,
    color: PropTypes.string,
  }).isRequired,
  onClickButton: PropTypes.func.isRequired,
};

export default ImageServiceBtn;
