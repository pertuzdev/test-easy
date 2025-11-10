import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isVisible: false,
};

const ProductSearchSlice = createSlice({
  name: 'ProductSearchSlice',
  initialState,
  reducers: {
    setIsVisible: (state, action) => {
      state.isVisible = action.payload;
    },
  },
});
export const { setIsVisible } = ProductSearchSlice.actions;
export const ProductSearchReducer = ProductSearchSlice.reducer;
