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

    //check if login was successfull.
    if (isSuccess && data && data.status === "success") {
      dispatch(setCredentials({ ...data?.data, token: data?.token }));
      navigate("/dashboard/overview");
    }
    console.log(error, data);
  }, [error, data, dispatch, navigate, reset, isSuccess, isError, Email]);

  return (
    <div className="h-[100vh] flex flex-col relative text-[#20272c] justify-evenly items-center">
      {/* form */}
      <form
        autoComplete="off"
        className="flex justify-start w-[100%] space-x-16 sm768:space-x-0 h-[100vh] items-centers"
        onSubmit={handleSubmit(loginUser)}
      >
        <img
          className="w-[50vw] sm768:w-[100vw] object-cover"
          src={credenceLoginImage}
          alt=""
        />

        <div className="w-[40vw] sm768:w-[95vw] sm768:h-[550px] sm768:rounded sm768:bg-[#000000a1] sm768:text-[white] p-5 sm768:absolute sm768:top-1/2 sm768:left-1/2 sm768:transform sm768:-translate-x-1/2 sm768:-translate-y-1/2 relative">
          <Link
            to={"/"}
            className="m-auto block text-center rounded-full cursor-pointer bg-[#f2f2f2] py-[16px] h-[64] text-[#000000] w-[180px]"
          >
            Return Home
          </Link>

          <div className="mt-[58px] sm768:p-5 absolute top-[50%] w-[100%] left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="pb-6 space-y-4">
              <h1 className="font-bold text-[52px]">Login</h1>
              <div>
                <span className="mr-7">New to Credence?</span>
                <Link to={"/signup"}>Sign Up</Link>
              </div>
            </div>

            <div className="pb-3 text-black">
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
                    ? "border-red-500 border block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                    : "focus:border-blue-500 border block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                }`}
                name="email"
                type="email"
                placeholder="Email"
              />
              <p className="text-red-600 sm768:text-[red]">
                {errors.email?.message}
              </p>
            </div>

            <div className="text-black">
              <input
                {...register("password", {
                  required: {
                    value: true,
                    message: "Password is missing.",
                  },
                })}
                className={`${
                  errors.password?.message
                    ? "border-red-500 border block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                    : "focus:border-blue-500 border block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                }`}
                type="password"
                placeholder="Password"
              />
              <p className="text-red-600 sm768:text-[red]">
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

            <Button
              text={
                isLoading ? (
                  <p className="loading_Animation_signUp_page">
                    Authenticating...
                  </p>
                ) : (
                  "Login to Dashboard"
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

export default Login;
