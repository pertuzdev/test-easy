import { createAsyncThunk } from '@reduxjs/toolkit';

export const addArrayItemIntoCart = createAsyncThunk(
  'cartSlice/addItemIntoCart',
  (param, thunkAPI) => {
    return param;
  }
);
