import React from 'react';
import { TouchableOpacity, Image } from 'react-native';
import { pixel } from '../../utils';
import { Facebook } from '../../../assets/icons';

export default function FacebookAuth({ useCredentials }) {
  LoginManager.setLoginBehavior('web_only');
  async function handleFacebookLogin() {
    return;
  }

  return (
    <TouchableOpacity onPress={() => handleFacebookLogin()}>
      <Image
        source={Facebook}
        style={{ width: pixel(40), height: pixel(40), marginHorizontal: 5 }}
        resizeMode="stretch"
      />
    </TouchableOpacity>
  );
}
