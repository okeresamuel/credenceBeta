import { BaseApi } from "../../App/Api/api";
import { setLogOutState, setCredentials } from "./authSlice";

const extendedApi = BaseApi.injectEndpoints({
  endpoints: (builder) => ({
    //REGISTERATION API
    registerUser: builder.mutation({
      query: (userRegistrationInfo) => ({
        url: "/signup",
        method: "POST",
        body: userRegistrationInfo,
      }),
    }),

    //COMPLETE YOUR PROFILE API
    completeProfile: builder.mutation({
      query: ({ completeUserData, userRole }) => ({
        url: `/completeProfile/${userRole}`,
        method: "POST",
        body: completeUserData,
      }),
    }),

    //LOGIN API
    login: builder.mutation({
      query: (userLoginInfo) => ({
        url: "/login",
        method: "POST",
        body: userLoginInfo,
      }),
    }),

    //REFRESH API
    refresh: builder.mutation({
      query: () => ({
        url: "/refresh",
        method: "GET",
      }),
      async onQueryStarted(arg, { dispatch, queryFulfilled }) {
        try {
          let data = await queryFulfilled;
          dispatch(setCredentials({ ...data.data, token: data.data.token }));
          console.log(data.data);
        } catch (error) {
          console.warn(error?.error?.data.message);
        }
      },
    }),

    //LOGIN API
    logout: builder.mutation({
      query: () => ({
        url: "/logout",
        method: "POST",
      }),
      async onQueryStarted(arg, { dispatch, queryFulfilled }) {
        try {
          await queryFulfilled;
          dispatch(setLogOutState());
          dispatch(BaseApi.util.resetApiState());
        } catch (error) {
          console.log(error);
        }
      },
    }),

    //FORGOT PASSWORD API
    forgotPassword: builder.mutation({
      query: (email) => ({
        url: "/forgotPassword",
        method: "POST",
        body: email,
      }),
    }),

    //RESET PASSWORD
    resetPassword: builder.mutation({
      query: ({ newPassword, token, id }) => ({
        url: `/resetPassword?token=${token}&id=${id}`,
        method: "POST",
        body: newPassword,
      }),
    }),

    //SEND OTP API
    sendOTP: builder.mutation({
      query: (data) => ({
        url: "/confirmOTP?signup=signup",
        method: "POST",
        body: data,
      }),
    }),

    //RESEND OTP API
    resendOTP: builder.mutation({
      query: (email) => ({
        url: "/resendOTP",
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
  useLogoutMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
  useResendOTPMutation,
  useSendOTPMutation,
  useUploadDocumentMutation,
  useRefreshMutation,
} = extendedApi;
