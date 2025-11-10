import React, { useEffect } from 'react';
// import { appleAuth } from "@invertase/react-native-apple-authentication";
// import { jwtDecode } from "jwt-decode";
import { pixel } from '../../utils';
import GenericIcon from '../../components/vector_icon/GenericIcon';
import { TouchableOpacity } from 'react-native';
import { decode, encode } from 'base-64';
import { useTranslation } from 'react-i18next';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';

export default function AppleAuth({ useCredentials }) {
  const { t } = useTranslation();
  useEffect(() => {
    if (!global.btoa) {
      global.btoa = encode;
    }

    if (!global.atob) {
      global.atob = decode;
    }
  }, []);
  async function onAppleButtonPress() {
    // try {
    //   const appleAuthRequestResponse = await appleAuth.performRequest({
    //     requestedOperation: appleAuth.Operation.LOGIN,
    //     requestedScopes: [appleAuth.Scope.EMAIL, appleAuth.Scope.FULL_NAME],
    //   });

    //   if (!appleAuthRequestResponse.identityToken) {
    //     alert(t("SignUp.apple_signin_failed"));
    //     return;
    //   }
    //   const { user, identityToken, fullName } = appleAuthRequestResponse;
    //   const decoded = jwtDecode(identityToken);
    //   const email = decoded.email;
    //   useCredentials(email, user, fullName?.givenName, fullName?.familyName, "apple");
    // } catch (error) {
    //   console.error(error);
    //   firebase.crashlytics().log(`onAppleButtonPress error`);
    //   firebase.crashlytics().recordError(error);
    // }
  }
  return (
    <TouchableOpacity onPress={() => onAppleButtonPress()}>
      <GenericIcon
        name={'apple'}
        style={{
          color: '#000',
          fontSize: pixel(30),
        }}
        isMaterialCommunityIcons={true}
      />
    </TouchableOpacity>
  );
}
