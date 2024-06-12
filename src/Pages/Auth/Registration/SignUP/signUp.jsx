import { Link, useNavigate } from "react-router-dom";
import credenceSignupImage from "../../../../assets/svgs/credenceSignupImage.svg";
import Button from "../../../../Components/Button/button";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import Model from "../../../../Components/Modal/modal";
import useToggle from "../../../../Hooks/useToggle/toggle";
import { useRegisterUserMutation } from "../../../../Features/AuthSlice/authApi";
import toast from "react-hot-toast";

function SignUp() {
  const [propertyType, setPropertyType] = useState();
  const navigate = useNavigate();
  const [open, setOpen] = useToggle();
  const [userEmail, setUserEmail] = useState();
  const [userRole, setUserRole] = useState();

  const [sendInfo, { isError, isLoading, isSuccess, data, error }] =
    useRegisterUserMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm();

  function registerUser(userInfo) {
    const { email, password, passwordConfirm, propertyType, role } = userInfo;
    let userEmail = email.trim().toLowerCase();
    let userPassword = password.trim();
    let userPasswordConfirm = passwordConfirm.trim();

    let userDetails = {
      email: userEmail,
      password: userPassword,
      passwordConfirm: userPasswordConfirm,
      propertyType,
      role,
    };

    sendInfo(userDetails);
    setUserEmail(userEmail);
    setUserRole(role);
  }

  useEffect(() => {
    //  check if an error exist
    if (
      isError &&
      error &&
      error.status === 409 &&
      error.data.status === "fail"
    ) {
      toast.error(error.data.message);
      return;
    }

    // check if signup was successfull
    if (isSuccess && data && data.status === "success") {
      navigate(
        `/signup/completeprofile/${userEmail}/${propertyType}/${userRole}`
      );
      reset();
      toast.success(data.message);
      return;
    }

    //check if Fetching is successfull
    if (
      isError &&
      error.status === "FETCH_ERROR" &&
      error.error === "TypeError: Failed to fetch"
    ) {
      toast.error(error.error);
    }
  }, [data, error]);

  return (
    <div className="h-[100vh] flex flex-col relative text-[#20272c] justify-evenly items-center">
      {/* form */}
      <form
        autoComplete="off"
        className="flex justify-start gap-10 lg:gap-16 w-[100%] h-[100vh] items-centers"
        onSubmit={handleSubmit(registerUser)}
      >
        <img
          className="w-[50vw] sm:w-[100vw] object-cover"
          src={credenceSignupImage}
          alt=""
        />

        <div className="w-[40vw] pt-5 sm:w-[95vw] sm:rounded sm:bg-[#000000a1] sm:h-[95vh] sm:text-[white]  sm:absolute sm:top-1/2 sm:left-1/2 sm:transform sm:-translate-x-1/2 sm:-translate-y-1/2 relative">
          <Link
            to={"/"}
            className="m-auto block text-center rounded-full cursor-pointer bg-[#f2f2f2] py-[16px] h-[64] text-[#000000] w-[180px]"
          >
            {" "}
            Return Home
          </Link>

          <div className="mt-[58px] sm:p-5 absolute top-[50%] w-[100%] left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="pb-6 space-y-4">
              <h1 className="font-bold text-[52px]">Sign Up</h1>
              <div>
                <span className="mr-7">Already have an account?</span>
                <Link to={"/login"}>Login</Link>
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
                      message: "Email is missing",
                    },
                    pattern: {
                      value: /^\w+([-+.']\w+)*@\w+([-.]\w+)*\.\w+([-.]\w+)*$/,
                      message: "Invalid email format",
                    },
                  })}
                  className={`${
                    errors.email?.message
                      ? "border-[red] border block w-full rounded-r-md px-3 py-2 focus:outline-none appearance-none"
                      : "focus:border-blue-500 border-[#cacaca] border block w-full rounded-r-md px-3 py-2 focus:outline-none appearance-none"
                  }`}
                  type="email"
                  placeholder="you@example.com"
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
                      ? "border-[red] border block w-full rounded-r-md px-3 py-2 focus:outline-none appearance-none"
                      : "focus:border-blue-500 border border-[#cacaca] block w-full rounded-r-md px-3 py-2 focus:outline-none appearance-none"
                  }`}
                  type="password"
                  placeholder="New Password"
                />
              </div>
              <p className="text-[red] sm:text-[red]">
                {errors.password?.message}
              </p>
            </div>

            {/* confirm password field */}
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
                      ? "border-[red] border block w-full rounded-r-md px-3 py-2 focus:outline-none appearance-none"
                      : "focus:border-blue-500 border border-[#cacaca] block w-full rounded-r-md px-3 py-2 focus:outline-none appearance-none"
                  }`}
                  type="password"
                  placeholder="Confirm Password"
                  name="passwordConfirm"
                />
              </div>
              <p className="text-[red]">{errors.passwordConfirm?.message}</p>
            </div>

            {/* select propertyType */}
            <div className={"mb-3"}>
              <select
                {...register("propertyType", {
                  required: {
                    value: true,
                    message: "Property type is missing",
                  },
                  onChange: (event) => {
                    setPropertyType(event.target.value);
                  },
                })}
                id="small"
                name="propertyType"
                className={`${
                  errors.propertyType?.message
                    ? "border-[red] block w-full px-3 py-2 text-sm  border text-black rounded-lg bg-white outline-none dark:border-gray-600 dark:placeholder-gray-400  dark:focus:ring-blue-500 dark:focus:border-blue-500"
                    : "border-gray-300 block w-full px-3 py-2 text-sm text-black border rounded-lg bg-white outline-none dark:border-gray-600 dark:placeholder-gray-400  dark:focus:ring-blue-500 dark:focus:border-blue-500"
                }`}
              >
                <option value={""}>Property Type</option>
                <option value="Estate">Estate</option>
                <option value="Gated Community">Gated Community</option>
                <option value="Serviced Apartment">Serviced Apartment</option>
                <option value="Offices">Offices</option>
                <option value="Plaza">Plaza</option>
                <option value="Mall">Mall</option>
                <option value="Hostels">Hostels</option>
                <br />
              </select>
              <p className="text-[red]">{errors.propertyType?.message}</p>
            </div>

            {/* select role */}
            <div className="mb-3">
              <select
                {...register("role", {
                  required: {
                    value: true,
                    message: "Role is missing",
                  },
                  disabled: !propertyType && true,
                })}
                name="role"
                id="default"
                className={`${
                  errors.role?.message
                    ? "border-[red] px-3 py-2 block w-full p-2 outline-none text-sm text-black border rounded-lg bg-white dark:placeholder-gray-400  dark:focus:ring-blue-500 dark:focus:border-blue-500"
                    : "border-gray-300 block px-3 py-2 w-full outline-none p-2 text-sm text-black border rounded-lg bg-white dark:placeholder-gray-400  dark:focus:ring-blue-500 dark:focus:border-blue-500"
                }`}
              >
                <option value={""}>Role</option>
                {propertyType === "Estate" ||
                propertyType === "Gated Community" ? (
                  <>
                    <option value="Resident">Resident</option>
                    <option value="Exco">Exco</option>
                  </>
                ) : (
                  <>
                    <option value="Resident">Resident</option>
                    <option value="Property Owner">Property Owner</option>
                    <option value="Property Manager">Property Manager</option>
                  </>
                )}
              </select>
              <p className="text-[red]">{errors.role?.message}</p>
            </div>

            {/* display model */}
            {open && (
              <Model
                btnTextContinue={"Continue"}
                btnTextCancle={"Cancle"}
                toggleModel={setOpen}
              >
                <h1 className="font-bold text-[20px] pb-6 pt-4">
                  Important Information
                </h1>
                <p>
                  Note that we’ll require you to provide document evidence to
                  prove you own the property
                </p>
              </Model>
            )}

            {isLoading ? (
              <div className="m-auto text-center rounded-full bg-[#000000] py-[16px] h-[64] text-[#fff] w-[208px]">
                <p className="loading_Animation_signUp_page ">
                  Authenticating...
                </p>
              </div>
            ) : (
              <Button
                className="m-auto block bg-[#000000] py-[16px] h-[64] text-[#fff] w-[208px]"
                text={"Create Account"}
              />
            )}
          </div>
        </div>
      </form>
    </div>
  );
}

export default SignUp;
