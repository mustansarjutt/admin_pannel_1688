import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  isAuthenticated: null
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUserDetails: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
    },
    clearUserDetails: (state) => {
      state.user = null;
      state.isAuthenticated = null;
    }
  }
});

export const { setUserDetails, clearUserDetails } = authSlice.actions;
export default authSlice.reducer;