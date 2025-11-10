import { CancelToken } from 'apisauce';
import { get, getWithoutTokenMerchant, patch, post, put } from '..';
import { Api } from '../api-end-point';

export const PersonalInfo = (body) => {
  let data = {
    first_name: body.firstName,
    last_name: body.lastName,
    phone_number: body.phoneNum,
    type_of_identification: body.identification,
    date_of_birth: body.birthDate,
    identification_code: body.identity_code,
  };
  return put(`${Api.PERSONALINFOAPI}`, { body: data, user: body });
};

export const GetPersonalInfo = (body) => {
  return get(`${Api.ME_API}`, { user: body });
};

export const ChangeAvatar = (body) => {
  const formData = new FormData();
  formData.append('avatar_image', {
    uri: body.image,
    type: body.type,
    name: body.name,
  });
  formData.append('token', body.token);

  return post(`${Api.CHANGE_AVATAR_API}`, {
    body: formData,
    type: 'form',
    user: body,
  });
};
export const changePassword = (body) => {
  const data = {
    current_password: body.currentPassword,
    password: body.password,
    password_confirmation: body.confirmPassword,
  };
  return patch(`${Api.CHANGE_PASSWORD_API}`, {
    body: data,
    user: body,
  });
};

export const getPatinetPurchaseProduct = (body) => {
  return getWithoutTokenMerchant(
    `${Api.PATIENTPURCHASEPRODUCTS}?email=${encodeURIComponent(body.email)}&external_id=${
      body.external_id
    }`,
    {
      cancelToken: { cancelToken: CancelToken.source().token },
    }
  );
};

export const getEasyMdCredits = (body) => {
  return get(`${Api.CREDITS_API}`, { user: body });
};

export const getVitelsCredentials = (body) => {
  return get(`${Api.VASTMINDZ_API}`, { user: body });
};
