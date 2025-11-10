import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import PropTypes from 'prop-types';
import { useNavigation } from '@react-navigation/native';
// Components
import Avatar from './avatar';
// Utils
import { colors, dimens, font, hp, pixel } from '../../../utils';
import { verticalScale } from 'react-native-size-matters';
import { TouchableOpacity } from 'react-native-gesture-handler';
import GenericIcon from '../../vector_icon/GenericIcon';

function Header(props) {
  const { avatarURL, fullName, status, doctor } = props;
  const navigation = useNavigation();

  // Adding back icon
  function handleNavigation() {
    if (navigation.canGoBack()) {navigation.goBack();}
  }

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <TouchableOpacity onPress={handleNavigation} style={{ marginRight: 5 }}>
          <GenericIcon
            name={'chevron-left'}
            style={{
              fontSize: pixel(35),
              color: 'black',
            }}
            isMaterialCommunityIcons={true}
          />
        </TouchableOpacity>
        <View
          style={{
            height: verticalScale(28),
            width: verticalScale(28),
          }}
        >
          <Avatar URL={avatarURL} size="xxs" />
          <View
            style={[
              styles.imageContanerBox,
              {
                backgroundColor: status === 'online' ? colors.green : colors.grey,
              },
            ]}
          />
        </View>

        <View style={styles.nameContainer}>
          <Text style={styles.fullName}>{fullName}</Text>
          <Text style={styles.status}>{doctor?.type}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  imageContanerBox: {
    height: verticalScale(8),
    width: verticalScale(8),
    borderRadius: verticalScale(8),
    position: 'absolute',
    right: -3,
    top: -3,
  },
  status: {
    ...font(400, 12, colors.descriptionColor),
  },
  nameContainer: {
    marginLeft: 8,
    gap: 2,
  },
  container: {
    elevation: 0,
    width: dimens.width,
    backgroundColor: colors.whiteColor,
    paddingTop: hp(45),
  },
  content: {
    height: verticalScale(40),
    alignItems: 'center',
    flexDirection: 'row',
    paddingLeft: 10,
    borderBottomColor: '#f0f0f0',
    borderBottomWidth: 1,
  },
  fullName: {
    ...font(600, 15, colors.primaryColor1),
  },
});

Header.propTypes = {
  avatarURL: PropTypes.string.isRequired,
  fullName: PropTypes.string.isRequired,
};

export default Header;
