import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  color: '#000',
  imageUrl: null,
  fullObject: {},
  selectCompany: {},
  universalLoading: false,
  beneficiary: {},
  planCart: {},
  easyMdCredits: null,
  searchText: '',
  isVisibleModal: false,
};

const dashboardSlice = createSlice({
  name: 'dashboardSlice',
  initialState,
  reducers: {
    setColor: (state, action) => {
      state.color = action.payload;
    },
    setImageURl: (state, action) => {
      state.imageUrl = action.payload;
    },
    setFullObject: (state, action) => {
      state.fullObject = action.payload;
    },
    setSelectCompany: (state, action) => {
      state.selectCompany = action.payload;
    },
    setUniversalLoading: (state, action) => {
      state.universalLoading = action.payload;
    },
    setBeneficiary: (state, action) => {
      state.beneficiary = action.payload;
    },
    setEasyMdCredits: (state, action) => {
      state.easyMdCredits = action.payload;
    },
    setPlanCart: (state, action) => {
      state.planCart = action.payload;
    },
    setSearchText: (state, action) => {
      state.searchText = action.payload;
    },
    setIsVisibleModal: (state, action) => {
      state.isVisibleModal = action.payload;
    },
  },
});
export const {
  setColor,
  setImageURl,
  setFullObject,
  setSelectCompany,
  setBeneficiary,
  setEasyMdCredits,
  setPlanCart,
  setSearchText,
  setIsVisibleModal,
} = dashboardSlice.actions;
export const dashboardReducer = dashboardSlice.reducer;
