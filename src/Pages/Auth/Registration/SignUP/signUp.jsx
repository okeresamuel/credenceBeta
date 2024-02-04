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
    console.log(userDetails);
  }

  useEffect(() => {
    console.log(data);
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
  }, [data, error]);

  return (
    <div className="h-[100vh] flex flex-col relative text-[#20272c] justify-evenly items-center">
      {/* form */}
      <form
        autoComplete="off"
        className="flex justify-start w-[100%] space-x-10 sm768:space-x-0 h-[100vh] items-centers"
        onSubmit={handleSubmit(registerUser)}
      >
        <img
          className="w-[50vw] sm768:fixed h-[inherit] sm768:w-[100vw] object-cover"
          src={credenceSignupImage}
          alt=""
        />

        <div className="w-[40vw] sm768:w-[95vw] sm768:h-[550px] sm768:rounded sm768:bg-[#0000003b] sm768:text-[white] p-5 sm768:absolute sm768:top-1/2 sm768:left-1/2 sm768:transform sm768:-translate-x-1/2 sm768:-translate-y-1/2 relative">
          <div>
            <Link
              to={"/"}
              className="m-auto block text-center rounded-full cursor-pointer bg-[#f2f2f2] py-[16px] h-[64] text-[#000000] w-[180px]"
            >
              Return Home
            </Link>

            <h1 className="font-bold sm768:text-[6vw] text-[3vw] pb-6 pt-4">
              Sign Up
            </h1>

            {/* email field */}
            <div className="pb-3 text-black">
              <input
                {...register("email", {
                  required: {
                    value: true,
                    message: "Email is missing",
                  },
                  pattern: {
                    value:
                      /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/,
                    message: "Invalid email format",
                  },
                })}
                className={`${
                  errors.email?.message
                    ? "border-[red] border block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                    : "focus:border-blue-500 border-[#cacaca] border block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                }`}
                type="email"
                placeholder="you@example.com"
              />
              <p className="text-[red]">{errors.email?.message}</p>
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
                      /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
                    message:
                      "Password should not be less than 8 characters, should contain at least 1 uppercase letter, 1 lowercase letter, digits [0-9] special characters [@&$%]",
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
                <option value="Gated communities">Gated communities</option>
                <option value="serviced apartments">serviced apartments</option>
                <option value="offices">offices</option>
                <option value="Plaza">Plaza</option>
                <option value="Malls">Malls</option>
                <option value="Hostels">Hostels</option>
                <br />
              </select>
              <p className="text-[red]">{errors.propertyType?.message}</p>
            </div>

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
                propertyType === "Gated communities" ? (
                  <>
                    <option value="Resident">Resident</option>
                    <option value="Estate Exco">Exco</option>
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

            <Button
              text={
                isLoading ? (
                  <p className="loading_Animation_signUp_page">
                    Authenticating...
                  </p>
                ) : (
                  "Create Account"
                )
              }
              className="m-auto block bg-[#000000] py-[16px] h-[64] text-[#fff] w-[208px]"
            />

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
          </div>
        </div>
      </form>
    </div>
  );
}

export default SignUp;
