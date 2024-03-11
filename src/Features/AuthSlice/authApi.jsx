import { BaseApi } from "../../App/Api/api";

const extendedApi = BaseApi.injectEndpoints({
  endpoints: (builder) => ({
    //REGISTERATION API
    registerUser: builder.mutation({
      query: (userRegistrationInfo) => ({
        url: "/api/signup",
        method: "POST",
        body: userRegistrationInfo,
      }),
    }),

    //COMPLETE YOUR PROFILE API
    completeProfile: builder.mutation({
      query: ({ completeUserData, userRole }) => ({
        url: `/api/completeProfile/${userRole}`,
        method: "POST",
        body: completeUserData,
      }),
    }),

    //LOGIN API
    login: builder.mutation({
      query: (userLoginInfo) => ({
        url: "/api/login",
        method: "POST",
        body: userLoginInfo,
      }),
    }),

    //FORGOT PASSWORD API
    forgotPassword: builder.mutation({
      query: (email) => ({
        url: "/api/forgotPassword",
        method: "POST",
        body: email,
      }),
    }),

    //RESEND OTP API
    sendOTP: builder.mutation({
      query: (data) => ({
        url: "/api/confirmOTP?signup=signup",
        method: "POST",
        body: data,
      }),
    }),

    //RESEND OTP API
    resendOTP: builder.mutation({
      query: (email) => ({
        url: "/api/resendOTP",
        method: "POST",
        body: email,
      }),
    }),
  }),
});

export const {
  useRegisterUserMutation,
  useCompleteProfileMutation,
  useLoginMutation,
  useForgotPasswordMutation,
  useResendOTPMutation,
  useSendOTPMutation,
} = extendedApi;
