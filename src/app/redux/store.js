import AsyncStorage from '@react-native-async-storage/async-storage';
import { combineReducers } from 'redux';
import { persistReducer, persistStore } from 'redux-persist';
import { configureStore } from '@reduxjs/toolkit';
import { loginSignupReducer } from './LoginSignup/LoginSignupSlice';
import { dashboardReducer } from './Dashboard/DashboardSlice';
import { cartReducer } from './Cart/CartSlice';
import { aboutYourDayReducer } from './AboutYourDay/AboutYourDaySlice';
import { userAppointmentReducer } from './Appointment/AppointmentSlice';
import { orderReducer } from './OrderRedux/OrderSlice';
import { PlanReducer } from './plans/PlanSlice';
import { WalkTroughReducer } from './WalkTrough/WalkTroughSlice';
import { ProductSearchReducer } from './ProductSearch/ProductSearchSlice';

const persistConfig = {
  key: '@doctorApp',
  storage: AsyncStorage,
};
const rootReducer = combineReducers({
  loginSignupReducer,
  dashboardReducer,
  cartReducer,
  aboutYourDayReducer,
  userAppointmentReducer,
  orderReducer,
  PlanReducer,
  WalkTroughReducer,
  ProductSearchReducer,
});
const reducer = (state, action) => {
  if (action.type === 'logoutapp' || action.type === 'loginSignupSlice/setLogout') {
    state = undefined;
    AsyncStorage.removeItem('@doctorApp');
  }
  return rootReducer(state, action);
};

const persistedReducer = persistReducer(persistConfig, reducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) => getDefaultMiddleware({ immutableCheck: false, serializableCheck: false }),
});
export const persistor = persistStore(store);
