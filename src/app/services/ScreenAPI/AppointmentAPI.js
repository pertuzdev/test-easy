import { Api } from '../api-end-point';
import { deleteApi, get, post } from '..';
import dayjs from 'dayjs';

export const getAppointmentDetails = (body) => {
  if (body?.appointment_id) {
    return get(`${Api.GET_APPOINTMENT_API}/${body?.appointment_id}`, { user: body });
  }
  if (body?.type) {
    return get(
      `${Api.GET_APPOINTMENT_API}?page=${body.page}&filter[type]=${body?.type}&type=${body.type}`,
      { user: body }
    );
  }
  return get(`${Api.GET_APPOINTMENT_API}?page=${body.page}`, { user: body });
};

export const getPrescriptionData = (body) => {
  return get(`${Api.GET_PRESCRIPTION_API}/${body?.id}`, { user: body });
};
export const getPrescriptionDataExportPdf = (body) => {
  return get(`${Api.GET_PRESCRIPTION_API}/${body?.id}/export`, { user: body });
};

export const getDoctor = (body) => {
  return get(`${Api.DOCTOR_API}/${body.id}`, { user: body });
};

export const deleteAppointment = (body) => {
  return deleteApi(`${Api.GET_APPOINTMENT_API}/${body.appointment_id}`, { user: body });
};

export const createAppointment = (body) => {
  var data;
  if (body.type === 'specialty') {
    data = {
      doctor_id: body.id,
      type: body.type,
      channel: body.chat,
      symptoms: [],
      reason: body.reason,
      appointment_date: body.date ? body.date : dayjs().format('YYYY-MM-DD'),
      appointment_time: body.time ? body.time : dayjs().format('hh:mm a'),
      beneficiary_id: body.beneficiary_id || '',
    };
  } else {
    data = {
      type: body.type,
      channel: body.chat,
      symptoms: [],
      reason: body.reason,
      appointment_date: body.date ? body.date : dayjs().format('YYYY-MM-DD'),
      appointment_time: body.time ? body.time : dayjs().format('hh:mm a'),
      beneficiary_id: body.beneficiary_id || '',
    };
  }

  return post(`${Api.GET_APPOINTMENT_API}`, { body: data, user: body });
};
