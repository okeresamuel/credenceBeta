import { createSlice } from "@reduxjs/toolkit";

export const authSlice = createSlice({
  name: "Auth",
  initialState: {
    userDetails: {},
    propertyOwner: {},
    propertyManager: {},
    propertyEsco: {},
    resident: {},
  },
  reducers: {
    setCredentials: (state, action) => {
      state.userDetails = action.payload;
    },
    setPropertyOwner: (state, action) => {
      state.propertyOwner = action.payload;
    },
    setLogOutState: (state) => {
      state.userDetails = {};
    },
  },

  
});

export default authSlice.reducer;
export const {
  setCredentials,
  setPropertyOwner,
  setLogOutState,
  setPropertyType,
  setRole,
} = authSlice.actions;
