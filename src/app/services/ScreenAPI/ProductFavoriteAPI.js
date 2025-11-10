import { post, postMerchent, putMerchent } from '..';
import { Api } from '../api-end-point';

export const addFavoriteProduct = (body) => {
  return postMerchent(`${Api.FAVORITEPRODUCT_API}`, { body });
};
export const deleteFavoriteProduct = (body) => {
  data = {
    email: body.email,
  };

  return putMerchent(`${Api.FAVORITEPRODUCT_API}/${body?.itemId}`, { body: data });
};

export const orderRate = (body) => {
  let data = new FormData();
  data.append('rate', body.rate);
  data.append('delivery_rate', body?.delieveryRate);
  data.append('note', body.note);

  return postMerchent(`${Api.ORDERS}/${body.orderId}/rates`, {
    body: data,
    type: 'form',
    user: body,
  });
};
export const appointemntRating = (body) => {
  let data = new FormData();
  data.append('consultation_rate', body?.consultRate.toString());
  data.append('doctor_rate', body?.doctorRate.toString());
  data.append('comment', body?.comment);
  return post(`${Api.GET_APPOINTMENT_API}/${body?.appointemntId}/rate`, {
    user: body,
    body: data,
    type: 'form',
  });
};
