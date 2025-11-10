import { Alert, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { RadioButton } from 'react-native-paper';
import GenericIcon from '../vector_icon/GenericIcon';
import { colors, hp, wp, font } from '../../utils';
import { Mastercard, Visa } from '../../../assets/image';

export default function SelectPaymentMethod({
  cardType,
  cardNumber,
  onPress,
  dataObject,
  checked,
  deletePaymentMethod,
}) {
  function confirmation() {
    Alert.alert(
      'Estas seguro?',
      'Me gustaría eliminar este método de pago?',
      [
        { text: 'No' },
        {
          text: 'Si',
          onPress: () => {
            deletePaymentMethod();
          },
        },
      ],
      { cancelable: false }
    );
  }
  function CardIconComponent({ style = {}, type }) {
    var source = null;
    switch (type) {
      case 'visa':
        source = Visa;
        break;
      case 'mastercard':
        source = Mastercard;
        break;
      default:
        break;
    }
    if (source)
      {return (
        <Image
          resizeMode="contain"
          source={source}
          style={{ width: wp(40), height: hp(30), ...style }}
        />
      );}
    return <></>;
  }

  return (
    <View style={styles.paymentMethodContainer}>
      <RadioButton.Android
        color={colors.primaryColor}
        value="TOS"
        onPress={onPress ? onPress : null}
        status={checked ? 'checked' : 'unchecked'}
      />
      <TouchableOpacity style={styles.btnContainer} onPress={onPress ? onPress : null}>
        <CardIconComponent type={dataObject?.type} />
        <View style={styles.cardContainer}>
          <Text style={{ ...font(400, 14, colors.primaryColor1), marginHorizontal: 10, flex: 0.6 }}>
            {dataObject?.type[0].toUpperCase() + dataObject?.type.slice(1)}
          </Text>
          <Text style={{ ...font(400, 12, colors.descriptionColor), flex: 1 }}>
            {dataObject?.card_number_mask}
          </Text>
        </View>
        <TouchableOpacity
          onPress={(e) => {
            e.stopPropagation();
            confirmation();
          }}
        >
          <GenericIcon name="delete-outline" style={{ fontSize: 20, color: 'black' }} />
        </TouchableOpacity>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  addContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomColor: '#C9C9C9',
    borderBottomWidth: 1,
    paddingVertical: 25,
    paddingLeft: 10,
  },
  paymentMethodContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    borderBottomColor: '#C9C9C9',
    borderBottomWidth: 1,
    padding: hp(10),
  },
  btnContainer: {
    flex: 1,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cardContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    flex: 1,
  },
});
