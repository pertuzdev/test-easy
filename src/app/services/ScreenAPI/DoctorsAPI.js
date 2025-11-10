import { deleteApi, get, post } from '..';
import { Api } from '../api-end-point';

export const DoctorSpecialist = (body) => {
  return get(`${Api.DOCTOR_SPECIALIST}{${body.id}}`, { user: body });
};

export const FavouriteDoctors = (body) => {
  return get(`${Api.FAVOURITE_DOCTOR_API}`, { user: body });
};
export const removeFavouriteDoctor = (body) => {
  return deleteApi(`${Api.FAVOURITE_DOCTOR_API}/${body.itemId}`, { user: body });
};

export const addFavouriteDoctor = (body) => {
  const formData = new FormData();
  formData.append('doctor_id', body.id);
  // formData.append(token, body.token);

  return post(`${Api.FAVOURITE_DOCTOR_API}`, { body: formData, type: 'form', user: body });
};
