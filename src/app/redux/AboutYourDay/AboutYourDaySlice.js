import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  moodValue: null,
  latestMoodUpdate: null,
  moodWeekData: [],
  moodDateData: [],
  steps: 0,
  healthData: {},
  vivantaConnect:false,
};

const aboutYourDaySlice = createSlice({
  name: 'AboutYourDaySlice',
  initialState,
  reducers: {
    setMoodValue: (state, action) => {
      state.moodValue = action.payload;
    },
    setSteps: (state, action) => {
      state.steps = action.payload;
    },
    setLatestMoodUpdate: (state, action) => {
      state.latestMoodUpdate = action.payload;
    },
    setMoodWeekData: (state, action) => {
      state.moodWeekData = action.payload;
    },
    setHealthData: (state, action) => {
      state.healthData = action.payload;
    },
    setMoodDateData: (state, action) => {
      state.moodDateData = action.payload;
    },
    setVivantaConnect:(state,action)=>{
      state.vivantaConnect = action.payload;
    },
  },
});

export const {
  setMoodValue,
  setSteps,
  setLatestMoodUpdate,
  setMoodWeekData,
  setHealthData,
  setMoodDateData,
  setVivantaConnect,
} = aboutYourDaySlice.actions;
export const aboutYourDayReducer = aboutYourDaySlice.reducer;
