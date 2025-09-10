import { configureStore } from '@reduxjs/toolkit';
import authSlice from './authSlice';
import languageSlice from './languageSlice';

export const store = configureStore({
  reducer: {
    auth: authSlice,
    language: languageSlice,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;