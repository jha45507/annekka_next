// src/store.js
import { configureStore } from '@reduxjs/toolkit';
import userReducer from './userSlice'
import signupModalReducer from './signupModalSlice'

export const store = configureStore({
  reducer: {
    user: userReducer,
    signupModal:signupModalReducer
  },
});

