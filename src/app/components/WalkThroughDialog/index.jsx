import React from 'react';
import PropTypes from 'prop-types';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { IconButton } from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import Logo from '../../../assets/logo.png';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const WalkThroughDialog = ({
  title,
  subTitle,
  primaryBtnText,
  secondaryBtnText,
  primaryIconName,
  themeBtnPrimary = 'primary',
  themeBtnSecondary = 'secondary',
  primaryBtnAction,
  secondaryBtnAction,
  closeAction }) => {

  const renderFormattedText = (text) => {
    const parts = text.split(/(@n.+?@n)/g);  // Divide el texto por el patrón @n...@n

    return parts.map((part, index) => {
      if (part.startsWith('@n') && part.endsWith('@n')) {
        const boldText = part.slice(2, -2);  // Elimina los delimitadores @n
        return <Text key={index} style={styles.boldText}>{boldText}</Text>;
      }
      return <Text key={index}>{part}</Text>;
    });
  };

  return (
    <>
      <IconButton
        icon="close"
        mode="contained"
        containerColor={'#fafafa'}
        style={styles.closeAction}
        iconColor={'#101010'}
        size={24}
        onPress={() => closeAction()}
      />
      <View style={styles.container}>
        <LinearGradient
          start={{ x: 0.5, y: 0.0 }} end={{ x: 0.5, y: 1.0 }}
          colors={['#FFFFFF', '#CFDFE6']}
          style={styles.bubble}>
          {title && (
            <Text style={styles.title}>{title}</Text>
          )}
          {subTitle && (
            <Text style={styles.text}>
              {renderFormattedText(subTitle)}  {/* Llamamos a la función para renderizar el texto */}
            </Text>
          )}
          <View style={styles.triangle} />
        </LinearGradient>
        <View style={styles.containerLogo}>
          <View style={styles.subContainer}>
            {primaryBtnText && (
              <TouchableOpacity
                style={themeBtnPrimary === 'primary' ? styles.whatsappButton : styles.iconButtonText}
                onPress={() => {
                  if (primaryBtnAction) {
                    primaryBtnAction();
                  }
                }}>
                {primaryIconName && (
                  <MaterialCommunityIcons
                    name={primaryIconName}
                    size={18}
                    color={themeBtnPrimary === 'primary' ? '#003970' : '#FAFAFA'} />
                )}
                <Text
                  style={[
                    themeBtnPrimary === 'primary' ?
                      styles.phoneNumber :
                      styles.textIconBtn,
                    primaryBtnText ?
                      styles.marginLeftIcon :
                      {},
                  ]}>
                  {primaryBtnText}
                </Text>
              </TouchableOpacity>
            )}
            {secondaryBtnText && (
              <TouchableOpacity
                style={themeBtnSecondary === 'secondary' ? styles.txtBtn : styles.whatsappButton}
                onPress={() => {
                  if (secondaryBtnAction) {
                    secondaryBtnAction();
                  }
                }}>
                <Text style={styles.endTutorialButton}>{secondaryBtnText}</Text>
              </TouchableOpacity>
            )}
          </View>
          <LinearGradient
            start={{ x: 0.5, y: 0.0 }} end={{ x: 0.5, y: 1.0 }}
            colors={['#FFFFFF', '#CFDFE6']}
            style={styles.circleContainerLogo}>
            <Image
              style={styles.logo}
              source={Logo} />
          </LinearGradient>
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: 20,
    justifyContent: 'center',
    flex: 1,
    position: 'absolute',
    bottom: 0,
  },
  bubble: {
    backgroundColor: '#f5f6fa',
    borderRadius: 20,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 2,
    width: 300,
    alignItems: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#003970',
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 14,
    color: '#003970',
    textAlign: 'left',
    alignSelf: 'flex-start',
  },
  boldText: {
    fontWeight: 'bold',
  },
  closeAction: {
    position: 'absolute',
    top: 24,
    right: 0,
  },
  whatsappButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#80EEC2',
    borderRadius: 8,
    paddingVertical: 5,
    paddingHorizontal: 20,
  },
  iconButtonText: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
    borderRadius: 8,
    paddingVertical: 5,
    paddingHorizontal: 20,
  },
  whatsappIcon: {
    width: 20,
    height: 20,
    marginRight: 10,
  },
  marginLeftIcon: {
    marginLeft: 8,
  },
  phoneNumber: {
    fontSize: 14,
    color: '#003970',
    fontWeight: 'bold',
  },
  textIconBtn: {
    fontSize: 14,
    color: '#FAFAFA',
    fontWeight: 'bold',
  },
  txtBtn: {
    marginTop: 10,
    backgroundColor: 'transparent',
    paddingVertical: 5,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  endTutorialButton: {
    fontSize: 14,
    color: '#FAFAFA',
    fontWeight: 'bold',
  },
  triangle: {
    width: 0,
    height: 0,
    borderLeftWidth: 16,
    borderRightWidth: 10,
    borderTopWidth: 14,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: '#CFDFE6',
    position: 'relative',
    bottom: -28,
    left: 100,
  },
  subContainer: {
    flex: 1,
    flexDirection: 'column',
    marginTop: 8,
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
  containerLogo: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  circleContainerLogo: {
    backgroundColor: '#f5f6fa',
    marginTop: 20,
    width: 72,
    height: 72,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 2,
  },
  logo: {
    width: 48,
    height: 48,
  },
});

WalkThroughDialog.propTypes = {
  title: PropTypes.string,
  subTitle: PropTypes.string,
  primaryBtnText: PropTypes.string,
  secondaryBtnText: PropTypes.string,
  primaryIconName: PropTypes.string,
  themeBtnPrimary: PropTypes.string,
  themeBtnSecondary: PropTypes.string,
  primaryBtnAction: PropTypes.func,
  secondaryBtnAction: PropTypes.func,
  closeAction: PropTypes.func,
};

export default WalkThroughDialog;
