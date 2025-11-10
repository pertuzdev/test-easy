import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  apointemntId: null,
  doctorId: null,
  selectDoctor: null,
  appointmentTimeDetails: null,
  appointmentDetails: null,
  isAppointmentRated: false,
};

const userAppointmentSlice = createSlice({
  name: 'userAppointmentSlice',
  initialState,
  reducers: {
    setAppointmentId: (state, action) => {
      state.apointemntId = action.payload;
    },
    setDoctorId: (state, action) => {
      state.doctorId = action.payload;
    },
    setSelectDoctor: (state, action) => {
      state.selectDoctor = action.payload;
    },
    setAppointmentTimeDetails: (state, action) => {
      state.appointmentTimeDetails = action.payload;
    },
    setAppointmentDetails: (state, action) => {
      state.appointmentDetails = action.payload;
    },
    setIsAppointmentRated: (state, action) => {
      state.isAppointmentRated = action.payload;
    },
  },
});

export const {
  setAppointmentId,
  setDoctorId,
  setSelectDoctor,
  setAppointmentTimeDetails,
  setAppointmentDetails,
  setIsAppointmentRated,
} = userAppointmentSlice.actions;
export const userAppointmentReducer = userAppointmentSlice.reducer;
