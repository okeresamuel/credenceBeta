import credenceLoginImage from "../../../assets/svgs/credenceLoginImage.svg";
import Checkbox from "../../../Components/Checkbox/checkBox";
import { Link, useNavigate } from "react-router-dom";
import Button from "../../../Components/Button/button";
import { useForm } from "react-hook-form";
import { useLoginMutation } from "../../../Features/AuthSlice/authApi";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import usePersist from "../../../Hooks/usePersist/persist";
import { setCredentials } from "../../../Features/AuthSlice/authSlice";
import { useDispatch } from "react-redux";

function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const [login, { isLoading, isSuccess, isError, error, data }] =
    useLoginMutation();
  const [persist, setPersist] = usePersist();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [Email, setUserEmail] = useState();

  function loginUser(data) {
    let userEmail = data.email.trim();
    let userPassword = data.password.trim();
    let userDetails = {
      email: userEmail,
      password: userPassword,
    };
    login(userDetails);
    setUserEmail(userEmail);
  }

  useEffect(() => {
    // check if userProfile is complete
    if (
      isError &&
      error &&
      error.status === 401 &&
      error.data.status === "fail" &&
      error.data.message === "Please complete your profile"
    ) {
      navigate(
        `/signup/completeprofile/${error?.data?.data?.email}/${error?.data?.data.propertyType}/${error?.data?.data?.role}`
      );
      reset();
      toast.error(error.data.message);
      return;
    }

    // check if userProfile credentials are correct
    if (
      isError &&
      error &&
      error.status === 400 &&
      error.data.status === "fail" &&
      error.data.message === "Invalid email or password"
    ) {
      toast.error(
        `${error?.data?.message}. Note that both fields may be case-sensitive.`
      );
    }

    // check if userEmail is correct
    if (
      isError &&
      error &&
      error.status === 400 &&
      error.data.status === "fail" &&
      error.data.message === "email must be a valid email"
    ) {
      toast.error(`${error?.data?.message}.`);
    }

    // check if user is a registered user
    if (
      isError &&
      error &&
      error.status === 404 &&
      error.data.status === "fail" &&
      error.data.message === "user not found"
    ) {
      toast.error(`${error?.data?.message}.`);
    }

    //check if Fetching is successfull
    if (
      isError &&
      error.status === "FETCH_ERROR" &&
      error.error === "TypeError: Failed to fetch"
    ) {
      toast.error(error.error);
    }

    //check if user has already completed his profile.
    if (
      isError &&
      error.status === 401 &&
      error.data.message ===
        "Please confirm your email, check your inbox for OTP"
    ) {
      navigate(`/otpconfirmation/${Email}`);
      toast.error(error.data.message);
    }

    // check if login was successfull.
    if (isSuccess && data && data.status === "success") {
      dispatch(setCredentials({ ...data?.data, token: data?.token }));
      navigate("/dashboard/overview");
    }
  }, [error, data, dispatch, reset, isSuccess, isError, Email]);

  return (
    <div className="h-[100vh] flex flex-col relative text-[#20272c] justify-evenly items-center">
      {/* form */}
      <form
        autoComplete="off"
        className="flex justify-start gap-10 lg:gap-16 w-[100%] h-[100vh] items-centers"
        onSubmit={handleSubmit(loginUser)}
      >
        <img
          className="w-[50vw] sm:w-[100vw] object-cover"
          src={credenceLoginImage}
          alt=""
        />

        <div className="w-[40vw] pt-5 sm:w-[95vw] sm:h-[95vh] sm:rounded sm:bg-[#000000a1] sm:text-[white]  sm:absolute sm:top-1/2 sm:left-1/2 sm:transform sm:-translate-x-1/2 sm:-translate-y-1/2 relative">
          <Link
            to={"/"}
            className="m-auto block text-center rounded-full cursor-pointer bg-[#f2f2f2] py-[16px] h-[64] text-[#000000] w-[180px]"
          >
            Return Home
          </Link>

          <div className="mt-[58px] sm:p-5 absolute top-[50%] w-[100%] left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="pb-6 space-y-4">
              <h1 className="font-bold text-[52px]">Login</h1>
              <div>
                <span className="mr-7">New to Credence?</span>
                <Link to={"/signup"}>Sign Up</Link>
              </div>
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
                      ? "border-[red] border block w-full rounded-r-md px-3 py-2 focus:outline-none appearance-none"
                      : "focus:border-blue-500 border block w-full rounded-r-md px-3 py-2 focus:outline-none appearance-none"
                  }`}
                  name="email"
                  type="email"
                  placeholder="Email"
                />
              </div>
              <p className="text-[red] sm:text-[red]">
                {errors.email?.message}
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
                    <path d="M0 8a4 4 0 0 1 7.465-2H14a.5.5 0 0 1 .354.146l1.5 1.5a.5.5 0 0 1 0 .708l-1.5 1.5a.5.5 0 0 1-.708 0L13 9.207l-.646.647a.5.5 0 0 1-.708 0L11 9.207l-.646.647a.5.5 0 0 1-.708 0L9 9.207l-.646.647A.5.5 0 0 1 8 10h-.535A4 4 0 0 1 0 8m4-3a3 3 0 1 0 2.712 4.285A.5.5 0 0 1 7.163 9h.63l.853-.854a.5.5 0 0 1 .708 0l.646.647.646-.647a.5.5 0 0 1 .708 0l.646.647.646-.647a.5.5 0 0 1 .708 0l.646.647.793-.793-1-1h-6.63a.5.5 0 0 1-.451-.285A3 3 0 0 0 4 5" />
                    <path d="M4 8a1 1 0 1 1-2 0 1 1 0 0 1 2 0" />
                  </svg>
                </span>
                <input
                  {...register("password", {
                    required: {
                      value: true,
                      message: "Password is missing.",
                    },
                  })}
                  className={`${
                    errors.password?.message
                      ? "border-[red] border block w-full rounded-r-md px-3 py-2 focus:outline-none appearance-none"
                      : "focus:border-blue-500 border block w-full rounded-r-md px-3 py-2 focus:outline-none appearance-none"
                  }`}
                  type="password"
                  placeholder="Password"
                />
              </div>
              <p className="text-[red] sm:text-[red]">
                {errors.password?.message}
              </p>
            </div>

            <div className="flex pt-5 pb-10 justify-between">
              <div>
                <Checkbox
                  checked={persist}
                  id={"checkbox"}
                  handleChange={() => {
                    setPersist((prev) => !prev);
                  }}
                  className={"pr-2"}
                />
                <label htmlFor="checkbox">Remember Me</label>
              </div>

              <Link to={"/forgotpassword"}>Forgot Password?</Link>
            </div>

            {isLoading ? (
              <div className="m-auto text-center rounded-full bg-[#000000] py-[16px] h-[64] text-[#fff] w-[208px]">
                <p className="loading_Animation_signUp_page ">
                  Authenticating...
                </p>
              </div>
            ) : (
              <Button
                className="m-auto block bg-[#000000] py-[16px] h-[64] text-[#fff] w-[208px]"
                text={"Login to Dashboard"}
              />
            )}
          </div>
        </div>
      </form>
    </div>
  );
}

export default Login;
