import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: false,
  orderDetails: [],
};

const orderSlice = createSlice({
  name: 'orderSlice',
  initialState,
  reducers: {
    setOrderDetials: (state, action) => {
      state.orderDetails = action.payload;
    },
  },
});
export const { setOrderDetials } = orderSlice.actions;
export const orderReducer = orderSlice.reducer;
