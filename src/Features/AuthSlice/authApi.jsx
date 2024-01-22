import { BaseApi } from "../../App/Api/api";

const extendedApi = BaseApi.injectEndpoints({
  endpoints: (builder) => ({
    //REGISTER
    registerUser: builder.mutation({
      query: (userRegistrationInfo) => ({
        url: "/api/signup",
        method: "POST",
        body: userRegistrationInfo,
      }),
    }),

    //LOGIN
    login: builder.mutation({
      query: (userLoginInfo) => ({
        url: "/api/login",
        method: "POST",
        body: userLoginInfo,
      }),
    }),
  }),
});

export const { useRegisterUserMutation, useLoginMutation } = extendedApi;
