import { useState, useEffect } from 'react';
import { getWithoutTokenMerchant } from '..';
import { CancelToken } from 'apisauce';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';
import { useSelector } from 'react-redux';

// Merchant Api Hook
function useApi(endpoint, isFocused = true) {
  const { defaultAddress } = useSelector((store) => store.loginSignupReducer);
  const [error, setError] = useState(null);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(null);
  const [source, setSource] = useState(null);

  useEffect(() => {
    (async function () {
      try {
        if (!endpoint) {return;}

        let res = {};
        const source = CancelToken.source();
        setSource(source);
        setLoading(true);

        const longitude = defaultAddress?.longitude ?? 0;
        const latitude = defaultAddress?.latitude ?? 0;

        if (defaultAddress) {
          const dataVal = `&long=${longitude}&lat=${latitude}`;
          const uri = `${endpoint}${dataVal}`;
          res = await getWithoutTokenMerchant(uri, { cancelToken: { cancelToken: source.token } });
          setData(res?.data?.data);
          setTotal(res?.data?.total || res?.data?.meta?.total);
          setError(null);
        } else {
          throw new Error('NDF010');
        }
      } catch (error) {
        setError(error.message);
        firebase.crashlytics().log('useApi useEffect() error');
        firebase.crashlytics().recordError(error);
      } finally {
        setLoading(false);
      }
    })();
  }, [endpoint, defaultAddress, isFocused]);

  return {
    error,
    data,
    loading,
    total,
    source,
  };
}

export default useApi;
