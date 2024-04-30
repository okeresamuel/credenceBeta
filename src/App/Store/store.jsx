import { configureStore } from "@reduxjs/toolkit";
import AuthSlice from "../../Features/AuthSlice/authSlice";
import { BaseApi } from "../Api/api";
import { setupListeners } from "@reduxjs/toolkit/query";

const store = configureStore({
  reducer: {
    [BaseApi.reducerPath]: BaseApi.reducer,
    AuthSlice: AuthSlice,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(BaseApi.middleware),
});
setupListeners(store.dispatch);
export default store;
