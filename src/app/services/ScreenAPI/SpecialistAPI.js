import { get } from '..';
import { Api } from '../api-end-point';

export const getSpecialistDetails = (body) => {
  return get(`${Api.SPECIALTIES_API}`, { user: body });
};

export const getDoctorListUsingSpecialistId = (body) => {
  if (body.id) {
    return get(`${Api.DOCTOR_API_PRIVATE}?filter[specialties]=${body.id}`, {
      user: body,
    });
  }
  return get(`${Api.DOCTOR_API_PRIVATE}?page=${body.page}&perPage=10`, { user: body });
};

export const getDoctorAvailability = (body) => {
  return get(`${Api.DOCTOR_API}/${body.doctorId}/calendar?from=${body.from}&to=${body.to}`, {
    user: body,
  });
};
