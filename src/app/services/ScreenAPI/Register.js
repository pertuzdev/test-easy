import { post, put } from '..';
import { Api } from '../api-end-point';

// Register the new user
export const Register = (body, isDuiRequired = false) => {
  let dataValue = {
    first_name: body.firstName,
    last_name: body.lastName,
    email: body.email,
    password: body.password,
    password_confirmation: body.confirmPassword,
    phone_number: body.phoneNumber,
    nationality: body.nationality,
  };

  if (isDuiRequired) {
    dataValue = {
      ...dataValue,
      type_of_identification: body.identification,
      identification_code: body.identity_code,
    };
  }

  return post(`${Api.SIGNUPAPI}`, { body: dataValue });
};

// Update the user's medical info
export const UpdateMedicalInfo = (body) => {
  let data = {
    sex: body.gender,
    type_of_blood: body.bloodGroup,
    weight: body.weight,
    height: body.height,
  };
  return put(`${Api.MEDICAL_INFO_API}`, { body: data, user: body });
};
