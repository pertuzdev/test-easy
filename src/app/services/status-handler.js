import Toast from 'react-native-toast-message';
import { requestNewToken } from './token';
import i18n from '../localization/locales/i18next';

const statusHandler = (err) => {
  const url = err?.config?.url;
  if (err.response) {
    switch (err.response.status) {
      case 401: {
        requestNewToken();
        break;
      }
      case 500: {
        Toast.show({
          type: 'error',
          text1: 'Estamos teniendo dificultades para obtener la información deseada, nuestro equipo está trabajando en arreglarlo.',
          text2: '',
        });
        break;
      }
      case 400: {
        Toast.show({
          type: 'info',
          text1: err?.response?.data?.message
            ? `${err?.response?.data?.message}`
            : `${err?.response?.data?.error}`,
          text2: '',
        });
        break;
      }

      case 404: {
        if (url.includes('login/social') || url.includes('vivanta/connect')) {break;}
        Toast.show({
          type: 'error',
          text1: err?.response?.data?.message
            ? url.includes('login')
              ? `${i18n.t('Login.failed')}`
              : `${err?.response?.data?.message}`
            : `${err?.response?.data?.error}`,
          text2: '',
        });
        break;
      }
      case 422: {
        Toast.show({
          type: 'error',
          text1: err?.response?.data?.message
            ? `${err?.response?.data?.message}`
            : `${err?.response?.data?.error}`,
          text2: 'Error',
        });
        break;
      }

      default: {
        Toast.show({
          type: 'error',
          text1: err?.response?.data?.message
            ? `${err?.response?.data?.message}`
            : `${err?.response?.data?.error}`,
          text2: '',
        });
      }
    }
  }
};

export default statusHandler;
