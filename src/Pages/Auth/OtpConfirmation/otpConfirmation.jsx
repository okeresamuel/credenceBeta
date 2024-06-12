import { useParams, useNavigate } from "react-router-dom";
import {
  useSendOTPMutation,
  useResendOTPMutation,
} from "../../../Features/AuthSlice/authApi";
import { useEffect } from "react";
import toast from "react-hot-toast";
import OtpInput from "../../../Components/Otpinput/otpInput";
import AppLoader2 from "../../../Components/Loader/AppLoader2";

function OtpConfirmation() {
  const { email } = useParams();
  const navigate = useNavigate();

  // Resend otp api
  const [
    resendOTP,
    {
      isLoading: isLoadingResendOTP,
      isError: isErrorResendOTP,
      error: errorResendOTP,
      isSuccess: isSuccessResendOTP,
      data: resendOTPData,
    },
  ] = useResendOTPMutation();

  // send otp api
  const [
    sendOTP,
    {
      isLoading: isLoadingSendOTP,
      isError: isErrorSendOTP,
      error: errorSendOTP,
      isSuccess: isSuccessSendOTP,
      data: sendOTPData,
    },
  ] = useSendOTPMutation();

  const onOtpSubmit = (otp) => {
    sendOTP({ email: email, OTP: otp });
  };

  // Sending OTP
  useEffect(() => {
    // check if user exists
    if (
      isErrorSendOTP &&
      errorSendOTP &&
      errorSendOTP?.status === 400 &&
      errorSendOTP?.data.status === "fail" &&
      errorSendOTP?.data.message === "Invalid user"
    ) {
      toast.error(errorSendOTP?.data.message);
    }

    // check otp validation status
    if (
      errorSendOTP?.status === 400 &&
      errorSendOTP?.data.status === "fail" &&
      errorSendOTP?.data.message === "Invalid OTP"
    ) {
      toast.error(errorSendOTP?.data.message);
    }

    //check if Fetching is successfull
    if (
      isErrorSendOTP &&
      errorSendOTP?.status === "FETCH_ERROR" &&
      errorSendOTP?.error === "TypeError: Failed to fetch"
    ) {
      toast.error(errorSendOTP?.error);
    }

    // check  if account is sucessfully validated
    if (sendOTPData?.status === "success" && isSuccessSendOTP) {
      navigate("/login");
      toast?.success("Your account have been verified. Please Login");
    }
  }, [errorSendOTP, isSuccessSendOTP, isErrorSendOTP, navigate, sendOTPData]);

  // Resending OTP
  useEffect(() => {
    // check if user exists
    if (
      isErrorResendOTP &&
      errorResendOTP &&
      errorResendOTP?.status === 400 &&
      errorResendOTP?.data.status === "fail" &&
      errorResendOTP?.data.message === "Invalid user"
    ) {
      toast.error(errorResendOTP?.data.message);
    }

    //check if otp was sent successfully (resend Otp)
    if (
      isSuccessResendOTP &&
      resendOTPData &&
      resendOTPData?.message ===
        "Please confirm your email, check your inbox for OTP"
    ) {
      toast.success(resendOTPData?.message);
    }

    //check if Fetching is successfull
    if (
      isErrorResendOTP &&
      errorResendOTP?.status === "FETCH_ERROR" &&
      errorResendOTP?.error === "TypeError: Failed to fetch"
    ) {
      toast.error(errorResendOTP?.error);
    }

    // check if user is already verified
    if (
      isErrorResendOTP &&
      errorResendOTP?.status === 400 &&
      errorResendOTP?.data?.status === "fail"
    ) {
      navigate("/login");
      toast.error(errorResendOTP?.data?.message);
    }
  }, [
    resendOTPData,
    navigate,
    isErrorResendOTP,
    isSuccessResendOTP,
    errorResendOTP,
  ]);

  return (
    <div className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-gray-50 py-12">
      <div className="relative bg-white p-10 w-[90vw] shadow-xl mx-auto max-w-fit rounded-2xl">
        <div className="mx-auto flex w-full max-w-md flex-col space-y-16">
          <div className="flex flex-col items-center justify-center text-center space-y-3">
            <div className="font-semibold text-3xl">
              <p>Email Verification</p>
            </div>
            <div className="flex flex-row text-sm font-medium text-gray-400">
              <p>We have sent a code to your email {email}</p>
            </div>
          </div>

          <div>
            <form autoComplete="off">
              <div className="flex flex-col space-y-16">
                <OtpInput length={6} onOtpSubmit={onOtpSubmit} />

                <div className="flex flex-col space-y-5">
                  <div>
                    <p className="flex flex-row items-center justify-center text-center w-full border rounded-xl outline-none py-4 bg-[#000000] border-none text-white text-sm shadow-sm">
                      {isLoadingSendOTP ? (
                        <p className="loading_Animation_signUp_page">
                          Authenticating...
                        </p>
                      ) : (
                        "Verify Account"
                      )}
                    </p>
                  </div>

                  <div className="flex flex-row items-center justify-center text-center text-sm font-medium space-x-3 text-gray-500">
                    <p>{`Didn't recieve code?`}</p>

                    {isLoadingResendOTP ? (
                      <AppLoader2 />
                    ) : (
                      <p
                        className="flex flex-row items-center text-blue-600 cursor-pointer"
                        onClick={() => {
                          resendOTP({ email: email });
                        }}
                      >
                        Resend
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OtpConfirmation;
