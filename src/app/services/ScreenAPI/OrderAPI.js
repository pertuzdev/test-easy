import { CancelToken } from 'apisauce';
import { getWithoutTokenMerchant, postMerchent } from '..';
import { Api } from '../api-end-point';

export const checkDeliveryAvailability = (body) => {
  return postMerchent(`${Api.DELIVERYAVAILABILITY}`, { body });
};
export const ordersCreate = (body) => {
  return postMerchent(`${Api.ORDERS}`, { body });
};

export const getOrderDetails = (body) => {
  return getWithoutTokenMerchant(`${Api.ORDERS}/${body?.id}`, {
    cancelToken: { cancelToken: CancelToken.source().token },
  });
};
export const ordersCreateAppointmetLab = (body) => {
  return postMerchent(`${Api.APPOINTMENTS_LAB}`, { body });
};
export const getBannerApi = (body) => {
  return getWithoutTokenMerchant(`${Api.BANNER_API}/${body.id}`, {
    cancelToken: { cancelToken: CancelToken.source().token },
  });
};

export const getLabAvailability = (body) => {
  return getWithoutTokenMerchant(`${Api.COMPANIES}/${body.companyId}/availability?from=${body.from}&to=${body.to}`, {
    cancelToken: { cancelToken: CancelToken.source().token },
  });
};
