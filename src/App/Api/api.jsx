import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const BaseApi = createApi({
  reducerPath: "BaseApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://credence-payment.onrender.com",
    credentials: "same-origin",
  }),
  endpoints: () => ({}),
});
