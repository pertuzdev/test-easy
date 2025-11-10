import axios from 'axios';
import crashlytics from '@react-native-firebase/crashlytics';
import statusHandler from './status-handler';
import dayjs from 'dayjs';

export function successRequest(response, token, userData) {
  return response;
}

export function successResponse(response, token, userData) {
  return response;
}

// error handler from request
export function errorRequest(error, token, userData) {
  statusHandler(error);
  const errorMessage = {
    path: error?.config?.url,
    message: error?.message,
  };
  crashlytics().log(`errorRequest Time (${dayjs()}):  ${JSON.stringify(errorMessage)}`);
  return Promise.reject(error);
}

// error handler from response
export function errorResponse(error, token, userData) {
  statusHandler(error);
  const errorMessage = {
    path: error?.config?.url,
    message: error?.message,
  };
  crashlytics().log(`errorResponse Time (${dayjs()}):  ${JSON.stringify(errorMessage)}`);
  return Promise.reject(error);
}

export default axios;
