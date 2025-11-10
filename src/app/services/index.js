import apiClient from './api-client';
import { REACT_APP_MERCHANT_API_STAGING, BASE_URL } from '@env';

const contentTypes = {
  json: 'application/json',
  form: 'multipart/form-data',
};

// Base function for GET requests
export const getWithoutTokenMerchant = async (route, { cancelToken = {} }) => {
  return apiClient(`${REACT_APP_MERCHANT_API_STAGING}${route}`, cancelToken);
};

export const postMerchent = async (route, { body, type = '', user = {} }) => {
  let headers = { 'Content-Type': 'application/json' };

  if (type !== '') {
    headers['Content-Type'] = contentTypes[type];
  }

  return apiClient({
    method: 'post',
    url: `${REACT_APP_MERCHANT_API_STAGING}${route}`,
    headers,
    data: body,
  });
};

export const putMerchent = async (route, { body }) => {
  let headers = { 'Content-Type': 'application/json' };

  return apiClient({
    method: 'put',
    url: `${REACT_APP_MERCHANT_API_STAGING}${route}`,
    headers,
    data: body,
  });
};

export const get = (route, { user = {} }) => {
  let headers = { 'Content-Type': 'application/json', Accept: 'application/json' };

  if (user.token) {
    headers.Authorization = `Bearer ${user.token}`;
  }

  return apiClient({ method: 'get', url: `${BASE_URL}${route}`, headers });
};

// Base function for POST requests
export const post = async (route, { body, type = '', user = {} }) => {
  let headers = { 'Content-Type': 'application/json' };

  if (user.token) {
    headers.Authorization = `Bearer ${user.token}`;
  }
  if (type !== '') {
    headers['Content-Type'] = contentTypes[type];
  }

  return apiClient({
    method: 'post',
    url: `${BASE_URL}${route}`,
    headers,
    data: body,
  });
};

// Base function for PUT requests
export const put = async (route, { body, type = '', user = {} }) => {
  let headers = { 'Content-Type': 'application/json' };
  if (user.token) {
    headers.Authorization = `Bearer ${user.token}`;
  }
  if (type !== '') {
    headers['Content-Type'] = contentTypes[type];
  }

  return apiClient({
    method: 'put',
    url: `${BASE_URL}${route}`,
    headers,
    data: body,
  });
};
// Base function for PAtTCH requests
export const patch = async (route, { body, type = '', user = {} }) => {
  let headers = { 'Content-Type': 'application/json' };
  if (user.token) {
    headers.Authorization = `Bearer ${user.token}`;
  }
  if (type !== '') {
    headers['Content-Type'] = contentTypes[type];
  }

  return apiClient({
    method: 'patch',
    url: `${BASE_URL}${route}`,
    headers,
    data: body,
  });
};

// Base function for delete requests
export const deleteApi = async (route, { type, user = {} }) => {
  let headers = { 'content-Type': 'application/json' };
  if (user.token) {
    headers.Authorization = `Bearer ${user.token}`;
  }
  if (type !== '') {
    headers['Content-Type'] = contentTypes[type];
  }
  return apiClient({
    method: 'delete',
    url: `${BASE_URL}${route}`,
    headers,
  });
};
