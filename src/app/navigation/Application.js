import axios from 'axios';
import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { OneSignal } from 'react-native-onesignal';
import { createStackNavigator } from '@react-navigation/stack';
import { IS_ANDROID } from '../utils';
import {
  errorRequest,
  errorResponse,
  successRequest,
  successResponse,
} from '../services/api-client';
import CallChatContainer from '../components/CallChatHook/CallChatContainer';
import { logedInScreens, notLogedInScreen } from './routes';

const Stack = createStackNavigator();

function LoggedScreen() {
  const { token, userData } = useSelector((store) => store.loginSignupReducer);

  useEffect(() => {
    const requestInterceptor = axios.interceptors.request.use(
      (response) => successRequest(response, token, userData),
      (error) => errorRequest(error, token, userData)
    );
    const responseInterceptor = axios.interceptors.response.use(
      (response) => successResponse(response, token, userData),
      (error) => errorResponse(error, token, userData)
    );

    return () => {
      axios.interceptors.request.eject(requestInterceptor);
      axios.interceptors.response.eject(responseInterceptor);
    };
  }, []);

  return (
    <CallChatContainer>
      <Stack.Navigator screenOptions={{ headerShown: false, gestureEnabled: false }}>
        {Object.entries(logedInScreens).map(([screenName, ScreenComponent], key) => (
          <Stack.Screen key={key} name={screenName} component={ScreenComponent} />
        ))}
      </Stack.Navigator>
    </CallChatContainer>
  );
}
function NotLoggedScreen() {
  const { token, userData } = useSelector((store) => store.loginSignupReducer);

  useEffect(() => {
    const requestInterceptor = axios.interceptors.request.use(
      (response) => successRequest(response, token, userData),
      (error) => errorRequest(error, token, userData)
    );
    const responseInterceptor = axios.interceptors.response.use(
      (response) => successResponse(response, token, userData),
      (error) => errorResponse(error, token, userData)
    );

    return () => {
      axios.interceptors.request.eject(requestInterceptor);
      axios.interceptors.response.eject(responseInterceptor);
    };
  }, []);

  return (
    <Stack.Navigator screenOptions={{ headerShown: false, gestureEnabled: false }}>
      {Object.entries(notLogedInScreen).map(([screenName, ScreenComponent], key) => (
        <Stack.Screen key={key} name={screenName} component={ScreenComponent} />
      ))}
    </Stack.Navigator>
  );
}

const ApplicationNavigator = () => {
  const { token } = useSelector((store) => store.loginSignupReducer);

  useEffect(() => {
    if (!IS_ANDROID) {
      OneSignal.Notifications.requestPermission(true);
    }
  }, []);

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {token !== null ? (
        <Stack.Screen name="DrawerLoged" component={LoggedScreen} />
      ) : (
        <Stack.Screen name="Drawer" component={NotLoggedScreen} />
      )}
    </Stack.Navigator>
  );
};

export default ApplicationNavigator;
