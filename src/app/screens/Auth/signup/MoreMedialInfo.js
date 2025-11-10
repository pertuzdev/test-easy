import { useEffect, useRef } from 'react';
import { View, SafeAreaView } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { setRegisterToken, setToken } from '../../../redux/LoginSignup/LoginSignupSlice';

import LottieView from 'lottie-react-native';
import { SignUp3Lottie } from '../../../../assets';
import { popToTop } from '../../../navigation/RouterServices';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';

const MoreMedicalInfo = ({ navigation }) => {
  const dispatch = useDispatch();
  const ref = useRef();
  const { registerToken } = useSelector((store) => store.loginSignupReducer);

  useEffect(() => {

    ref?.current?.play();


  }, []);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ flex: 1, padding: 0, backgroundColor: 'transparent' }}>
        <LottieView
          ref={ref}
          loop={false}
          autoPlay={false}
          source={SignUp3Lottie}
          style={{ flex: 1 }}
          resizeMode="cover"
          onAnimationFinish={async () => {
            try {
              await Promise.all([
                dispatch(setToken(registerToken)),
                dispatch(setRegisterToken(null)),
              ]);
            } catch (e) {
              firebase.crashlytics().log('MoreMedicalInfo error');
              firebase.crashlytics().recordError(e);
              popToTop();
            }
          }}
        />
      </View>
    </SafeAreaView>
  );
};

export default MoreMedicalInfo;
