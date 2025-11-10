import { setToken, setUserData } from '../redux/LoginSignup/LoginSignupSlice';
import { store } from '../redux/store';

export const requestNewToken = async () => {
  const dispatch = store.dispatch;
  dispatch(setToken(null));
  dispatch(setUserData(null));
};
