import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  steps: [],
  currentStep: {},
  showWalkThrough: false,
  finished: false,
};

const WalkTroughSlice = createSlice({
  name: 'WalkTroughSlice',
  initialState,
  reducers: {
    setSteps: (state, action) => {
      state.steps = action.payload;
    },
    setCurrentStep: (state, action) => {
      state.currentStep = action.payload;
    },
    setShowWalkThrough: (state, action) => {
      state.showWalkThrough = action.payload;
    },
    setFinished: (state, action) => {
      state.finished = action.payload;
    },
  },
});
export const {
  setSteps,
  setCurrentStep,
  setShowWalkThrough,
  setFinished,
} = WalkTroughSlice.actions;
export const WalkTroughReducer = WalkTroughSlice.reducer;
