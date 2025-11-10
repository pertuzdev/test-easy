import { post } from '..';
import { Api } from '../api-end-point';

export const login = (body) => {
  let data = new FormData();
  data.append('email', body.email);
  data.append('password', body.password);
  return post(`${Api.LOGINAPI}`, { body });
};
export const socialLogin = (body) => {
  let data = new FormData();
  data.append('email', body.email);
  data.append('password', body.password);
  data.append('first_name', body.first_name);
  data.append('last_name', body.last_name);
  data.append('nationality', body.nationality);
  data.append('social_login_type', body.social_login_type);

  return post(`${Api.SOCIALLOGINAPI}`, { body });
};

export const forgetPassword = (body) => {
  const data = {
    email: body.forgotEmail,
  };
  return post(`${Api.FORGET_PASSWORD}`, { body: data });
};
