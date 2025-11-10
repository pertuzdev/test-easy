import React from 'react';
import { TouchableOpacity, Image } from 'react-native';

// import { GoogleSignin, statusCodes } from "@react-native-google-signin/google-signin";
import { pixel } from '../../utils';
import { Google } from '../../../assets/icons';
import { REACT_APP_GOOGLE_CLIENT_ID } from '@env';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';
// Adding google web client id in env
export default function GoogleAuth({ useCredentials }) {
  const googleLogin = async () => {
    // try {
    //   GoogleSignin.configure({
    //     webClientId: REACT_APP_GOOGLE_CLIENT_ID,
    //     ClientId: REACT_APP_GOOGLE_CLIENT_ID, // this is little guy sometimes you need
    //     offlineAccess: false,
    //   });
    //   await GoogleSignin.signOut();
    //   await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
    //   const { user } = await GoogleSignin.signIn();
    //   // Removing becuause firstName and lastName is taking while on boarding
    //   useCredentials(user.email, user.id, user?.givenName, user?.familyName, "google");
    // } catch (error) {
    //   if (error.code === statusCodes.SIGN_IN_CANCELLED) {
    //   } else if (error.code === statusCodes.IN_PROGRESS) {
    //   } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
    //   } else {
    //     console.error(error);
    //   }
    //   firebase.crashlytics().log(`GoogleAuth error`);
    //   firebase.crashlytics().recordError(error);
    // }
  };

  return (
    <TouchableOpacity onPress={() => googleLogin()}>
      <Image
        resizeMode="contain"
        source={Google}
        style={{ width: pixel(39), height: pixel(39), marginHorizontal: 5 }}
      />
    </TouchableOpacity>
  );
}
