import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import Button from "../../../Components/Button/button";
import credenceForgetPasswordImage from "../../../assets/svgs/credenceForgetPasswordImage.svg";
import { useEffect } from "react";
import { useResetPasswordMutation } from "../../../Features/AuthSlice/authApi";
import toast from "react-hot-toast";

function ForgotPassword() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm();

  const [resetPassword, { isLoading, isError, error, isSuccess, data }] =
    useResetPasswordMutation();
  const [searchParams] = useSearchParams();

  const id = searchParams.get("id");
  const token = searchParams.get("token");
  const navigate = useNavigate();

  function sendNewPassword(newPassword) {
    resetPassword({ newPassword, token, id });
  }

  useEffect(() => {
    //check if Fetching is successfull
    if (
      isError &&
      error.status === "FETCH_ERROR" &&
      error.error === "TypeError: Failed to fetch"
    ) {
      toast.error(error.error);
    }

    //check if data
    if (isSuccess && data) {
      navigate("/login");
      reset();
      toast.success(data.message);
    }

    //check if error
    if (
      isError &&
      error &&
      error.status === 400 &&
      error.data.message === "Invalid or expired token"
    ) {
      toast.error(error.data.message);
    }
  }, [
    data,
    isError,
    error?.error,
    error?.status,
    isSuccess,
    navigate,
    reset,
    error,
  ]);

  return (
    <div className="h-[100vh] flex flex-col relative text-[#20272c] justify-evenly items-center">
      {/* form */}
      <form
        autoComplete="off"
        className="flex justify-start w-[100%] space-x-6 sm768:space-x-0 h-[100vh] items-centers"
        onSubmit={handleSubmit(sendNewPassword)}
      >
        <img
          className="w-[50vw] sm768:w-[100vw] object-cover"
          src={credenceForgetPasswordImage}
          alt="credence login image"
        />

        <div className="w-[90vw] sm768m:w-[95vw] sm768:h-[550px] sm768:rounded sm768:bg-[#000000a1] sm768:text-[white] p-5 sm768:absolute sm768:top-1/2 sm768:left-1/2 sm768:transform sm768:-translate-x-1/2 sm768:-translate-y-1/2 relative">
          <Link
            to={"/"}
            className="m-auto block text-center rounded-full cursor-pointer bg-[#f2f2f2] py-[16px] h-[64] text-[#000000] w-[180px]"
          >
            Return Home
          </Link>

          <div className="mt-[40px] p-5 pr-10 sm:pr-5 absolute top-[50%] w-[100%] left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="pb-5 space-y-3">
              <p className="font-bold text-[5vw] sm768:text-[8vw]">
                Reset Password
              </p>
              <p className="break-words leading-6">
                {`Welcome back! You're just a few steps away from resetting your password and accessing your account.`}
              </p>
            </div>

            {/* Password field */}
            <div className="pb-3 text-black">
              <input
                {...register("password", {
                  required: {
                    value: true,
                    message: "Password is missing",
                  },
                  pattern: {
                    value:
                      /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?;.^&#])[A-Za-z\d@$!%.*?;^&#]{8,30}$/,
                    message:
                      "Password should not be less than 8 characters, should contain at least 1 uppercase letter, 1 lowercase letter, digits [0-9] special characters (@$.!%*?;^&#)",
                  },
                })}
                className={`${
                  errors.password?.message
                    ? "border-[red] border block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                    : "focus:border-blue-500 border border-[#cacaca] block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                }`}
                type="password"
                placeholder="New Password"
              />
              <p className="text-[red]">{errors.password?.message}</p>
            </div>

            {/* confirm password field */}
            <div className="pb-3 text-black">
              <input
                {...register("passwordConfirm", {
                  required: {
                    value: true,
                    message: "Confirm Password",
                  },
                  validate: (value) =>
                    value === watch("password") || "Passwords do not match",
                })}
                className={`${
                  errors.passwordConfirm?.message
                    ? "border-[red] border block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                    : "focus:border-blue-500 border border-[#cacaca] block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                }`}
                type="password"
                placeholder="Confirm Password"
                name="passwordConfirm"
              />
              <p className="text-[red]">{errors.passwordConfirm?.message}</p>
            </div>

            <Button
              text={
                isLoading ? (
                  <p className="loading_Animation_signUp_page">
                    Authenticating...
                  </p>
                ) : (
                  "Reset"
                )
              }
              className="m-auto block bg-[#000000] py-[16px] h-[64] text-[#fff] w-[208px]"
            />
          </div>
        </div>
      </form>
    </div>
  );
}

export default ForgotPassword;
