import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getVitelsCredentials } from './PersonalInfoAPI';
import { notify } from '../../utils/notifications';
import { goBack } from '../../navigation/RouterServices';
import { setVitals } from '../../redux/LoginSignup/LoginSignupSlice';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';

function usePlan(props) {
  const dispatch = useDispatch();
  const { userData, token } = useSelector((store) => store.loginSignupReducer);
  const [plan, setCurrPlan] = useState(false);
  const [loading, setLoading] = useState(true);
  const [freeTrial, setFreeTrial] = useState(false);

  async function getVitalsRecord() {
    if (userData?.active_plan) {
      try {
        const vitalsData = await getVitelsCredentials({ token });
        setCurrPlan(true);
        setFreeTrial(true);
        dispatch(setVitals(vitalsData?.data));
      } catch (e) {
        firebase.crashlytics().log('usePlan getVitalsRecord() error');
        firebase.crashlytics().recordError(e);
        notify({
          title: 'Vitals',
          description: 'Not found vitals data.',
          type: 'error',
          visibilityTime: 5000,
        });
        setLoading(false);
        goBack();
      } finally {
        setLoading(false);
      }
    } else {
      setLoading(false);
    }
  }

  useEffect(() => {
    getVitalsRecord();
  }, []);

  return { plan, freeTrial, loading };
}

export default usePlan;
