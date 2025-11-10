import apiClient from '../api-client';
import { Api } from '../api-end-point';
import { REACT_APP_MERCHANT_API_STAGING, BASE_URL } from '@env';

export const fileUpload = (file) => {
  let data = new FormData();
  data.append('file', {
    uri: file.uri,
    type: file.type,
    name: file.name,
  });
  data.append('email', file?.email);
  data.append('external_id', file?.external_id);
  let headers = {
    'Content-Type': 'multipart/form-data',
    Accept: 'application/json',
  };

  return apiClient({
    method: 'post',
    url: `${REACT_APP_MERCHANT_API_STAGING}files`,
    headers,
    data,
  });
};

export const fileUploadForAppointment = (file) => {
  let data = new FormData();
  data.append('file', {
    uri: file.uri,
    type: file.type,
    name: file.name,
  });

  let headers = {
    'Content-Type': 'multipart/form-data',
    Authorization: `Bearer ${file.token}`,
  };

  return apiClient({
    method: 'post',
    url: `${BASE_URL}${Api.GET_APPOINTMENT_API}/${file.appointmentId}/files`,
    headers,
    data,
  });
};
