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

    //COMPLETE YOUR PROFILE
    completeProfile: builder.mutation({
      query: (userCompleteInfo) => ({
        url: "",
        method: "POST",
        body: userCompleteInfo,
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

export const {
  useRegisterUserMutation,
  useCompleteProfileMutation,
  useLoginMutation,
} = extendedApi;
