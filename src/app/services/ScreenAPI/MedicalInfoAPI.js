import { get, put } from '..';
import { Api } from '../api-end-point';

export const GetConditions = (body) => {
  return get(`${Api.MEDICAL_CONDITIONS}`, { user: body });
};
export const GetAllergies = (body) => {
  return get(`${Api.ALLERGIES}`, { user: body });
};

export const UpdateDrugAllergies = (body) => {
  let data = {
    allergies: body.allergies,
  };
  return put(`${Api.DRUG_ALLERGIES}`, { body: data, user: body });
};
export const UpdateMedicalConditions = (body) => {
  let data = {
    conditions: body.conditions,
  };
  return put(`${Api.MEDICAL_CONDITIONS}`, { body: data, user: body });
};
