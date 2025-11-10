import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { orderRate } from '../../../../services/ScreenAPI/ProductFavoriteAPI';
import LikeUnlikeCommonHeader from '../../../../components/ConsultasComponent/LikeUnlikeCommonHeader';
import { OrderRateBanner } from '../../../../../assets/image';
import { useTranslation } from 'react-i18next';
import LoadingModal from '../../../../components/Loders/LoadingModal';
import { notify } from '../../../../utils/notifications';
import { navigate } from '../../../../navigation/RouterServices';

import firebase from '@react-native-firebase/app';
import '@react-native-firebase/crashlytics';

function OrderRating({ route }) {
  const { rating_ } = route?.params;
  const [value, setValue] = useState('');
  const [rating, setRating] = useState(0);
  const [loading, setLoading] = useState(false);
  const [rateDelievery, setRateDelievery] = useState(null);
  const { t } = useTranslation();
  const [alreadyRated, setAlreadyRated] = useState(false);

  const { orderDetails } = useSelector((store) => store.orderReducer);
  const { token, userData } = useSelector((store) => store.loginSignupReducer);

  async function rateOrder() {
    setLoading(true);
    try {
      await orderRate({
        token,
        rate: rating,
        delieveryRate: rateDelievery,
        note: value,
        orderId: orderDetails?.id,
      })
        .then((res) => {
          if (res?.status == 204) {
            notify({ type: 'success', title: 'Gracias por calificar el pedido' });
            navigate('Orders', { screen: 'Orders' });
          }
        })
        .catch((err) => {
          firebase.crashlytics().log(`${rating} == 0  ? La calificación no será enviada 0 : Algo salió mal`);
          firebase.crashlytics().recordError(err);
          rating == 0
            ? notify({ type: 'error', title: 'La calificación no será enviada 0' })
            : notify({ type: 'error', title: 'Algo salió mal' });
        });
    } catch (error) {
      firebase.crashlytics().log('rate order failed');
      firebase.crashlytics().recordError(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (Array.isArray(rating_) && rating_.length > 0) {setAlreadyRated(true);}
  }, []);
  return (
    <>
      {alreadyRated ? (
        <LikeUnlikeCommonHeader
          value={rating_[rating_.length - 1]?.note}
          setValue={setValue}
          onReady={() => {
            rateOrder();
          }}
          ratingValue={rating_[rating_.length - 1]?.rate}
          ratingCompleted={(rat) => {
            setRating(rat);
          }}
          btnTitle={'Listo'}
          imageSource={OrderRateBanner}
          inputBoxTitle={t('Pharmacy.leave_comment')}
          title1={t('Pharmacy.order_Heading')}
          title2={t('Pharmacy.service_heading')}
          title3={'¿Recibiste tu pedido completo?'}
          rateDelievery={rating_[rating_.length - 1]?.delivery_rate}
          setRateDelievery={setRateDelievery}
          alreadyRated
        />
      ) : (
        <LikeUnlikeCommonHeader
          value={value}
          setValue={setValue}
          onReady={() => {
            rateOrder();
          }}
          ratingValue={rating}
          ratingCompleted={(rat) => {
            setRating(rat);
          }}
          btnTitle={'Listo'}
          imageSource={OrderRateBanner}
          inputBoxTitle={t('Pharmacy.leave_comment')}
          title1={t('Pharmacy.order_Heading')}
          title2={t('Pharmacy.service_heading')}
          title3={'¿Recibiste tu pedido completo?'}
          rateDelievery={rateDelievery}
          setRateDelievery={setRateDelievery}
        />
      )}
      <LoadingModal visible={loading} />
    </>
  );
}

export default OrderRating;
