import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  cancelPlanDetails:{} ,
};

const PlanSlice = createSlice({
  name: 'PlanSlice',
  initialState,
  reducers: {
    setCancelPlanDetails: (state, action) => {
      state.cancelPlanDetails = action.payload;
    },
  },
});
export const { setCancelPlanDetails } = PlanSlice.actions;
export const PlanReducer = PlanSlice.reducer;
