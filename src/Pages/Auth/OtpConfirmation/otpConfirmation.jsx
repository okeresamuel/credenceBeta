import { useForm } from "react-hook-form";
import { useParams } from "react-router-dom";
import {
  useSendOTPMutation,
  useResendOTPMutation,
} from "../../../Features/AuthSlice/authApi";
import { useEffect } from "react";
import toast from "react-hot-toast";

function OtpConfirmation() {
  const { email } = useParams();
  const { register, handleSubmit, setFocus, reset } = useForm();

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

  function sendOtp(data) {
    let {
      firstNumber,
      secondNumber,
      thirdNumber,
      fourthNumber,
      fifthNumber,
      sixthNumber,
    } = data;
    let OTP = `${firstNumber}${secondNumber}${thirdNumber}${fourthNumber}${fifthNumber}${sixthNumber}`;
    sendOTP({ email: email, OTP: OTP });
  }

  // Send OTP
  useEffect(() => {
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
  }, [errorSendOTP, sendOTPData]);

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
  }, [resendOTPData, errorResendOTP]);

  return (
    <div className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-gray-50 py-12">
      <div className="relative bg-white px-6 pt-10 pb-9 shadow-xl mx-auto w-full max-w-[95vw] rounded-2xl">
        <div className="mx-auto flex w-full max-w-md flex-col space-y-16">
          <div className="flex flex-col items-center justify-center text-center space-y-2">
            <div className="font-semibold text-3xl">
              <p>Email Verification</p>
            </div>
            <div className="flex flex-row text-sm font-medium text-gray-400">
              <p>We have sent a code to your email {email}</p>
            </div>
          </div>

          <div>
            <form autoComplete="off" onSubmit={handleSubmit(sendOtp)}>
              <div className="flex flex-col space-y-16">
                <div className="flex flex-row items-center justify-between mx-auto w-full max-w-xs">
                  <div className="w-16 h-16 ">
                    <input
                      className="w-full h-full flex flex-col items-center justify-center text-center px-5 outline-none rounded-xl border border-gray-200 text-lg bg-white focus:bg-gray-50 focus:ring-1 ring-blue-700"
                      {...register("firstNumber", {
                        required: {
                          value: true,
                        },
                        maxLength: 1,
                        onChange: (event) => {
                          let value = event.target.value;
                          value !== "" && setFocus("secondNumber");
                        },
                      })}
                      type="text"
                      inputMode="numeric"
                    />
                  </div>
                  <div className="w-16 h-16 ">
                    <input
                      className="w-full h-full flex flex-col items-center justify-center text-center px-5 outline-none rounded-xl border border-gray-200 text-lg bg-white focus:bg-gray-50 focus:ring-1 ring-blue-700"
                      {...register("secondNumber", {
                        required: {
                          value: true,
                        },
                        maxLength: 1,
                        onChange: (event) => {
                          let value = event.target.value;
                          value !== "" && setFocus("thirdNumber");
                        },
                      })}
                      type="text"
                      inputMode="numeric"
                    />
                  </div>
                  <div className="w-16 h-16 ">
                    <input
                      className="w-full h-full flex flex-col items-center justify-center text-center px-5 outline-none rounded-xl border border-gray-200 text-lg bg-white focus:bg-gray-50 focus:ring-1 ring-blue-700"
                      {...register("thirdNumber", {
                        required: {
                          value: true,
                        },
                        maxLength: 1,
                        onChange: (event) => {
                          let value = event.target.value;
                          value !== "" && setFocus("fourthNumber");
                        },
                      })}
                      type="text"
                      inputMode="numeric"
                    />
                  </div>
                  <div className="w-16 h-16 ">
                    <input
                      className="w-full h-full flex flex-col items-center justify-center text-center px-5 outline-none rounded-xl border border-gray-200 text-lg bg-white focus:bg-gray-50 focus:ring-1 ring-blue-700"
                      {...register("fourthNumber", {
                        required: {
                          value: true,
                        },
                        maxLength: 1,
                        onChange: (event) => {
                          let value = event.target.value;
                          value !== "" && setFocus("fifthNumber");
                        },
                      })}
                      type="text"
                      inputMode="numeric"
                    />
                  </div>
                  <div className="w-16 h-16 ">
                    <input
                      className="w-full h-full flex flex-col items-center justify-center text-center px-5 outline-none rounded-xl border border-gray-200 text-lg bg-white focus:bg-gray-50 focus:ring-1 ring-blue-700"
                      {...register("fifthNumber", {
                        required: {
                          value: true,
                        },
                        maxLength: 1,
                        onChange: (event) => {
                          let value = event.target.value;
                          value !== "" && setFocus("sixthNumber");
                        },
                      })}
                      type="text"
                      inputMode="numeric"
                    />
                  </div>
                  <div className="w-16 h-16 ">
                    <input
                      className="w-full h-full flex flex-col items-center justify-center text-center px-5 outline-none rounded-xl border border-gray-200 text-lg bg-white focus:bg-gray-50 focus:ring-1 ring-blue-700"
                      {...register("sixthNumber", {
                        required: {
                          value: true,
                        },
                        maxLength: 1,
                      })}
                      type="text"
                      inputMode="numeric"
                    />
                  </div>
                </div>

                <div className="flex flex-col space-y-5">
                  <div>
                    <button className="flex flex-row items-center justify-center text-center w-full border rounded-xl outline-none py-5 bg-[#000000] border-none text-white text-sm shadow-sm">
                      {isLoadingSendOTP ? (
                        <p className="loading_Animation_signUp_page">
                          Authenticating...
                        </p>
                      ) : (
                        "Verify Account"
                      )}
                    </button>
                  </div>

                  <div className="flex flex-row items-center justify-center text-center text-sm font-medium space-x-3 text-gray-500">
                    <p>{`Didn't recieve code?`}</p>

                    {isLoadingResendOTP ? (
                      <p className="loading_Animation_signUp_page">
                        Please wait...
                      </p>
                    ) : (
                      <p
                        className="flex flex-row items-center text-blue-600 cursor-pointer"
                        onClick={() => {
                          resendOTP({ email: "okeresamuel360@gmail.com" });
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
