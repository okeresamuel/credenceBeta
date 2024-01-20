import { createSlice } from "@reduxjs/toolkit";

export const authSlice = createSlice({
  name: "Auth",
  initialState: {
    userDetails: {},
  },
  reducers: {
    setCredentials: (state, action) => {},
    setLogOutState: (state, action) => {},
  },
});

export default authSlice.reducer;
export const { setCredentials, setLogOutState } = authSlice.actions;
