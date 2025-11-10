import { get, post } from '..';
import { Api } from '../api-end-point';

export const UpdateMood = (body) => {
  let data = new FormData();
  data.append('mood', body.moodStatus);
  return post(`${Api.MOOD_UPDATE_API}`, { body: data, type:'form', user: body });
};
export const getTodayMood = (body) => {

  return get(`${Api.MOOD_UPDATE_API}`, {  user: body });
};

export const GetWeeklyMood = (body) => {
  return get(`${Api.MOOD_DATA_API}`, { user: body });
};
