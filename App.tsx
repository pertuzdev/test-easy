import React, { useEffect } from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import Toast from 'react-native-toast-message';
import KeepAwake from 'react-native-keep-awake';

import { NetworkStatus, ApplicationNavigator, NavigationRef, RouteNameRef } from './src/app/navigation';
import i18n from './src/app/localization/locales/i18next';
import { store, persistor } from './src/app/redux/store';
import { colors, toastConfig } from './src/app/utils';
import OneSignalContainer from './src/app/OneSignal';
import { I18nextProvider } from 'react-i18next';
import VersionChecker from './src/app/components/VersionChecker';

import crashlytics from '@react-native-firebase/crashlytics';
import analytics from '@react-native-firebase/analytics';

const App: React.FC = () => {
  useEffect(() => {
    async function fetchData() {
      const lng = await AsyncStorage.getItem('language-Selected');
      if (lng) {
        await i18n.changeLanguage(JSON.parse(lng));
      }
    }

    fetchData();

    crashlytics().log('App initialized');
  }, []);

  return (
    <NetworkStatus>
      <KeepAwake />
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <OneSignalContainer>
            <I18nextProvider i18n={i18n}>
              <VersionChecker>
                <NavigationContainer
                  ref={NavigationRef}
                  onReady={() => {
                    RouteNameRef.current = NavigationRef.current?.getCurrentRoute()?.name || '';
                  }}
                  onStateChange={async () => {
                    const previousRouteName = RouteNameRef.current;
                    const currentRouteName = NavigationRef.current?.getCurrentRoute()?.name || '';

                    if (previousRouteName !== currentRouteName) {
                      await analytics().logScreenView({
                        screen_name: currentRouteName,
                        screen_class: currentRouteName,
                      });
                    }

                    RouteNameRef.current = currentRouteName;
                  }}
                >
                  <StatusBar
                    barStyle="dark-content"
                    translucent
                    backgroundColor={colors.transparentColor}
                  />
                  <ApplicationNavigator />
                  <Toast config={toastConfig} />
                </NavigationContainer>
              </VersionChecker>
            </I18nextProvider>
          </OneSignalContainer>
        </PersistGate>
      </Provider>
    </NetworkStatus>
  );
};

export default App;
