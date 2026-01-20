// src/userSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    addUser: (state: any, action: any) => {

      // Add user
      localStorage.setItem("user", JSON.stringify(action.payload))
      return action.payload; // payload is the object of user details
    },
    deleteUser: (state: any, action: any) => {


      //remove token from local storage
      localStorage.removeItem("web-token")
      localStorage.removeItem("user")


      // Delete user
      return {}; // Reset state to an empty object
    },
  },
});

export const { addUser, deleteUser }: any = userSlice.actions;
export default userSlice.reducer;