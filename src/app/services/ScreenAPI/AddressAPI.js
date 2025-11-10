import { deleteApi, get, post, put } from '..';
import { Api } from '../api-end-point';

export const GetAddresses = (body) => {
  return get(`${Api.ME_API}`, { user: body });
};

export const AddAddress = (body) => {
  const data = {
    patient_id: body.patientId,
    type: body.type,
    house: body.houseNum,
    street_one: body.address,
    street_two: body.reference,
    city: body.city,
    state: body.state,
    zip: body.zip,
    country: body.country,
    latitude: JSON.stringify(body.latitude),
    longitude: JSON.stringify(body.longitude),
    is_default: body.defaultAddress,
  };
  if (body?.id) {
    return put(`${Api.ADDRESS_API}/${body.id}`, { body: data, user: body });
  } else {
    return post(`${Api.ADDRESS_API}`, { body: data, user: body });
  }
};

export const DeleteAddress = (body) => {
  return deleteApi(`${Api.ADDRESS_API}/${body.id}`, { user: body });
};
