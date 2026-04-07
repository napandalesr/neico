import { configureStore } from '@reduxjs/toolkit';
import registerReducer from './slices/registerSlice';
import selectsReducer from './slices/selectsSlice';
import userReducer from './slices/userSlice';
import geolocationReducer from './slices/geolocationSlice';

export const store = configureStore({
  reducer: {
    register: registerReducer,
    selects: selectsReducer,
    user: userReducer,
    geolocation: geolocationReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;