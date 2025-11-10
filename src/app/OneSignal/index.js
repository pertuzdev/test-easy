import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { OneSignal } from 'react-native-onesignal';
import { REACT_APP_ONE_SIGNAL_APP_ID } from '@env';
import { getAgeRangeFromYear, getYearFromDate, isValidDateFormat, toUnixTimestamp } from '../utils/arrayTransform';

function OneSignalContainer(props) {
  const { children } = props;
  const { userData, token } = useSelector((store) => store.loginSignupReducer);

  const setupOneSignal = (userId) => {
    OneSignal.login(userId.toString());
    OneSignal.User.addTags({
      first_name: `${userData?.first_name}`,
      last_name: `${userData?.last_name}`,
      user_name: `${userData?.easymd_id}`,
    });

    if (userData?.date_of_birth && isValidDateFormat(userData?.date_of_birth)) {
      OneSignal.User.addTags({
        birthdate: `${toUnixTimestamp(userData?.date_of_birth)}`,
        birth_year: `${getYearFromDate(userData?.date_of_birth)}`,
      });

      const age_range = getAgeRangeFromYear(Number(`${getYearFromDate(userData?.date_of_birth)}`));
      if (age_range) {
        OneSignal.User.addTag('age_range', `${age_range}`);
      }
    }
  };

  const unsubscribeOneSignal = () => {
    OneSignal.logout();
  };

  useEffect(() => {
    if (REACT_APP_ONE_SIGNAL_APP_ID && OneSignal) {
      OneSignal?.initialize(REACT_APP_ONE_SIGNAL_APP_ID);
      if (token && userData?.external_id) {
        setupOneSignal(userData?.external_id);
      }

      if (!token) {
        unsubscribeOneSignal();
      }
    }
  }, [OneSignal, REACT_APP_ONE_SIGNAL_APP_ID, token, userData]);

  return <>{children}</>;
}

export default OneSignalContainer;
