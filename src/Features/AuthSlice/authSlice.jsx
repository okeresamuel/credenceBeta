import { createSlice } from "@reduxjs/toolkit";

export const authSlice = createSlice({
  name: "Auth",
  initialState: {
    userDetails: {},
  },
  reducers: {
    setCredentials: (state, action) => {},
    setLogOutState: (state) => {
      state.userDetails = null;
    },
  },
});

export default authSlice.reducer;
export const { setCredentials, setLogOutState, setPropertyType, setRole } =
  authSlice.actions;
