import { get, post } from '..';
import { Api } from '../api-end-point';

export const getHealthData = (body) => {
  return get(`${Api.METRICS_API}`, { user: body });
};
export const getGraphs = (body) => {
  return get(`${Api.METRICS_API}/graphs`, { user: body });
};
export const getStepsWeeks = (body) => {
  return get(`${Api.STEPS_WEEK_DATA}`, { user: body });
};

export const getVivantaConnect = (body)=>{
  return post(`${Api.VIVANTA_CONNECT_API}`,{user:body});
};
