import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const BaseApi = createApi({
  reducerPath: "BaseApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://credence-payment-z980.onrender.com",
    credentials: "same-origin",
  }),
  endpoints: () => ({}),
});
