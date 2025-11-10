import { get, post } from '..';
import { Api } from '../api-end-point';

export const uploadVitals = (body) => {
  return post(`${Api.VITALS_API}`, { body: body?.data, user: body });
};

export const getVitelsRecord = (body) => {
  return get(`${Api.VITALS_API}?period=${body?.filter}`, { user: body });
};
