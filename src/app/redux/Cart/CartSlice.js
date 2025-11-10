import { createSlice } from '@reduxjs/toolkit';
import { addArrayItemIntoCart } from './service';

const initialState = {
  cartItems: [],
  cartCompany: null,
  loading: true,
  selectItem: null,
  uploadedFilesURLS: [],
};

const cartSlice = createSlice({
  name: 'cartSlice',
  initialState,
  reducers: {
    setCartItems: (state, action) => {
      state.cartItems = action.payload;
    },
    setCartCompany: (state, action) => {
      state.cartCompany = action.payload;
    },
    setSelectItem: (state, action) => {
      state.selectItem = action.payload;
    },
    setUploadedFilesURLS: (state, action) => {
      state.uploadedFilesURLS = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(addArrayItemIntoCart.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(addArrayItemIntoCart.fulfilled, (state, { payload }) => {
      state.loading = false;
      state.cartItems = payload;
    });
    builder.addCase(addArrayItemIntoCart.rejected, (state) => {
      state.loading = false;
    });
  },
});
export const { setCartItems, setCartCompany, setSelectItem, setUploadedFilesURLS } =
  cartSlice.actions;
export const cartReducer = cartSlice.reducer;
