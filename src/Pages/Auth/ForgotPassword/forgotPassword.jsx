import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import Button from "../../../Components/Button/button";
import credenceForgetPasswordImage from "../../../assets/svgs/credenceForgetPasswordImage.svg";
import { useForgotPasswordMutation } from "../../../Features/AuthSlice/authApi";
import { useEffect } from "react";
import toast from "react-hot-toast";

function ForgotPassword() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const [getPassword, { isLoading, isError, isSuccess, data, error }] =
    useForgotPasswordMutation();
  const navigate = useNavigate();

  function sendEmail(data) {
    let email = data.email.trim().toLowerCase();
    getPassword({ email: email });
  }

  useEffect(() => {
    //check if user exist
    if (
      isError &&
      error.status === 404 &&
      error.data.message === "user not found"
    ) {
      toast.error(error.data.message);
    }

    //check if Fetching is successfull
    if (
      isError &&
      error.status === 'FETCH_ERROR' &&
      error.error === "TypeError: Failed to fetch"
    ) {
      toast.error(error.error);
    }

     //check if Email is valid
     if (
      isError &&
      error.status === 400 &&
      error.data.message === "email must be a valid email"
    ) {
      toast.error(error.data.message);
    }


    //check if Email was sent
    if (
      isSuccess &&
      data.status === "success" &&
      data.message === "Token sent to email!"
    ) {
      reset();
      navigate(`/forgotpassword/notification`);
    }
  }, [data, error]);

  return (
    <div className="h-[100vh] flex flex-col relative text-[#20272c] justify-evenly items-center">
      {/* form */}
      <form
        autoComplete="off"
        className="flex justify-start w-[100%] space-x-6 sm768:space-x-0 h-[100vh] items-centers"
        onSubmit={handleSubmit(sendEmail)}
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

          <div className="mt-[40px] p-5 pr-10 absolute top-[50%] w-[100%] left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="pb-5 space-y-3">
              <p className="font-bold text-[5vw] sm768:text-[8vw]">
                Forgot Password
              </p>
              <p className="break-words leading-6">
                {`Forgotten your password? Enter your email address below, and
                we'll email instructions for setting a new one.`}
              </p>
            </div>
            
            <div className="pb-3">
            <div className="text-black flex">
            <span className="inline-flex items-center px-3 text-sm text-gray-900 bg-gray-200 border border-e-0 border-gray-300 rounded-s-md">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 16 16"
                  >
                    <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1zm13 2.383-4.708 2.825L15 11.105zm-.034 6.876-5.64-3.471L8 9.583l-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741M1 11.105l4.708-2.897L1 5.383z" />
                  </svg>
                </span>
              <input
                {...register("email", {
                  required: {
                    value: true,
                    message: "Email is missing.",
                  },
                  pattern: {
                    value: /^\w+([-+.']\w+)*@\w+([-.]\w+)*\.\w+([-.]\w+)*$/,
                    message: "Invalid email format",
                  },
                })}
                className={`${
                  errors.email?.message
                    ? "border-[red] border block w-full rounded-r-md text-[#000000] px-3 py-2 focus:outline-none appearance-none"
                    : "focus:border-blue-500 border block w-full rounded-r-md px-3 text-[#000000] py-2 focus:outline-none appearance-none"
                }`}
                name="email"
                type="email"
                placeholder="Email Address"
              />
              </div>
              <p className="text-[red] pt-2">{errors.email?.message}</p>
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
