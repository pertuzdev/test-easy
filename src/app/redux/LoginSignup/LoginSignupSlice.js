import { createSlice } from '@reduxjs/toolkit';
import { OneSignal } from 'react-native-onesignal';

const initialState = {
  loading: false,
  userData: {},
  vitals: {},
  token: null,
  registerToken: null,
  defaultAddress: null,
  defaultAtmCard: null,
  selectCoupon: null,
  userCredit: null,
  deepLink: null,
  incomingCall: null,
  deliveryAmount: 0.0,
  socialLoginData: null,
  instantAppointmentPrice: 4.99,
};

const loginSignupSlice = createSlice({
  name: 'loginSignupSlice',
  initialState,
  reducers: {
    setToken: (state, action) => {
      state.token = action.payload;
    },
    setLogout: (state, action) => {
      state.token = action.payload;
    },
    setInstantAppointmentPrice: (state, action) => {
      state.instantAppointmentPrice = action.payload;
    },
    setUserData: (state, action) => {
      const data = action.payload;
      if (data?.active_plan) {
        OneSignal.User.addTag('user_type', data?.active_plan?.name);
      } else {
        OneSignal.User.addTag('user_type', 'free');
      }
      state.userData = action.payload;
    },
    setRegisterToken: (state, action) => {
      state.registerToken = action.payload;
    },
    setDefaultAddress: (state, action) => {
      state.defaultAddress = action.payload;
    },
    setAtmCard: (state, action) => {
      state.defaultAtmCard = action.payload;
    },
    setCredit: (state, action) => {
      state.userCredit = action.payload;
    },
    setVitals: (state, action) => {
      state.vitals = action.payload;
    },
    setDeepLink: (state, action) => {
      state.deepLink = action.payload;
    },
    setIncommingCall: (state, action) => {
      state.incomingCall = action.payload;
    },
    setSelectedCoupon: (state, action) => {
      state.selectCoupon = action.payload;
    },
    setDeliveryAmount: (state, action) => {
      state.deliveryAmount = action.payload;
    },
    setSocialLoginData: (state, action) => {
      state.socialLoginData = action.payload;
    },
  },
});
export const {
  setToken,
  setUserData,
  setLogout,
  setRegisterToken,
  setDefaultAddress,
  setAtmCard,
  setCredit,
  setVitals,
  setDeepLink,
  setIncommingCall,
  setSelectedCoupon,
  setDeliveryAmount,
  setSocialLoginData,
  setInstantAppointmentPrice,
} = loginSignupSlice.actions;
export const loginSignupReducer = loginSignupSlice.reducer;
