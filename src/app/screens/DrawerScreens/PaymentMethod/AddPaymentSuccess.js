import { Image, View } from 'react-native';
import { AddCardSuccess } from '../../../../assets/image';
import { useEffect } from 'react';
import { goBack, navigate } from '../../../navigation/RouterServices';

export default function AddPaymentCardSuccess({}) {
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      goBack();
      navigate('PaymentMethod');
    }, 1000);

    // Clear the timeout if the component unmounts before it fires
    return () => clearTimeout(timeoutId);
  }, []); // Empty dependency array to run the effect only once

  return (
    <View style={{ flex: 1 }}>
      <Image source={AddCardSuccess} style={{ height: '100%', width: '100%' }} />
    </View>
  );
}
