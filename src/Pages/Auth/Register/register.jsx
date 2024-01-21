import credenceSignupImage from "../../../assets/svgs/credenceSignupImage.svg";
import { Link } from "react-router-dom";
import Button from "../../../Components/Button/button";
import { Controller, useForm } from "react-hook-form";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import "./register.css";
import { useEffect } from "react";
import { useRegisterUserMutation } from "../../../Features/AuthSlice/authApi";

function Register() {
  const [
    sendInfo,
    { isError, isLoading, isSuccess, isUninitialized, data, error },
  ] = useRegisterUserMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    control,
    setFocus,
    reset,
  } = useForm();

  function registerUser(userInfo) {
    console.log(userInfo);
    sendInfo(userInfo);
  }

  useEffect(() => {
    console.log(error);
  }, [data, error]);

  function atLeastOneMediumChecked(selectedMediums) {
    return selectedMediums?.length > 0;
  }

  return (
    <div className="h-[100vh] w-[100vw] overflow-hidden sm768:overflow-y-scroll flex flex-col relative text-[#20272c] justify-evenly items-center">
      {/* form */}
      <form
        autoComplete="off"
        className="flex w-[100vw] h-[100vh] sm768:space-x-0 space-x-5 items-centers relative"
        onSubmit={handleSubmit(registerUser)}
      >
        <img
          className="w-[50vw] sm768:fixed h-[inherit] sm768:w-[100vw] object-cover"
          src={credenceSignupImage}
          alt=""
        />

        <div className="w-[50vw] sm768:w-[95vw] overflow-y-scroll sm768:overflow-y-auto sm768:rounded sm768:bg-[#0000003b] sm768:text-[white] p-5 pr-10 sm768:pr-5 sm768:top-1/2 sm768:left-1/2 sm768:transform sm768:-translate-x-1/2 sm768:-translate-y-1/2 relative">
          <div>
            <Link
              to={"/"}
              className="m-auto block text-center rounded-full cursor-pointer bg-[#f2f2f2] py-[16px] h-[64] text-[#000000] w-[180px]"
            >
              Return Home
            </Link>

            <h1 className="font-bold sm768:text-[6vw] text-[3vw] pb-6 pt-4">
              Complete your profile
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

            {/* firstName field */}
            <div className="pb-3 text-black">
              <input
                {...register("firstName", {
                  required: {
                    value: true,
                    message: "First name is missing.",
                  },
                  maxLength: {
                    value: 15,
                    message: "First name should not be more than 15 characters",
                  },
                  minLength: {
                    value: 6,
                    message: "First name should not be less than  6 characters",
                  },
                  pattern: {
                    value: /^[A-Za-z0-9]*$/,
                    message:
                      "First name should contain only letters and numbers",
                  },
                })}
                className={`${
                  errors.firstname?.message
                    ? "border-[red] border block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                    : "focus:border-blue-500 border border-[#cacaca] block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                }`}
                name="firstName"
                type="text"
                placeholder="First Name"
              />
              <p className="text-[red]">{errors.firstname?.message}</p>
            </div>

            {/* lastName field */}
            <div className="pb-3 text-black">
              <input
                {...register("lastName", {
                  required: {
                    value: true,
                    message: "Last name is missing.",
                  },
                  maxLength: {
                    value: 15,
                    message: "Last name should not be more than 15 characters",
                  },
                  pattern: {
                    value: /^[A-Za-z0-9]*$/,
                    message:
                      "Last name should contain only letters and numbers",
                  },
                })}
                className={`${
                  errors.lastname?.message
                    ? "border-[red] border block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                    : "focus:border-blue-500 border border-[#cacaca] block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                }`}
                name="lastName"
                type="text"
                placeholder="Last Name"
              />
              <p className="text-[red]">{errors.lastname?.message}</p>
            </div>

            {/* phone number field */}
            <div className="pb-3 text-black">
              <Controller
                control={control}
                name="phoneNumber"
                rules={{
                  required: {
                    value: true,
                    message: "Phone number is missing",
                  },
                  minLength: {
                    value: 10,
                    message: "Phone number should not be less than 10",
                  },
                }}
                render={({ field: { onChange, onBlur, value } }) => (
                  <PhoneInput
                    onChange={onChange}
                    onBlur={onBlur}
                    value={value}
                    country={"ng"}
                    buttonStyle={{
                      textAlign: "left",
                      backgroundColor: "#fffeff",
                      transition: "ease-in",
                      border: `${
                        errors?.phoneNumber?.message ? "1px solid red" : ""
                      }`,
                    }}
                    dropdownStyle={{
                      backgroundColor: "#fffeff",
                      color: "black",
                    }}
                    inputStyle={{
                      border: `${
                        errors?.phoneNumber?.message ? "1px solid red" : ""
                      }`,
                    }}
                  />
                )}
              />
              <p className="text-[red]">{errors?.phoneNumber?.message}</p>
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
                  errors.confirmpassword?.message
                    ? "border-[red] border block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                    : "focus:border-blue-500 border border-[#cacaca] block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                }`}
                type="password"
                placeholder="Confirm Password"
                name="passwordConfirm"
              />
              <p className="text-[red]">{errors.passwordConfirm?.message}</p>
            </div>

            {/* checkbox fields */}
            <div
              className={`px-3 py-[10px] rounded border-[1px] mb-3  ${
                errors?.role
                  ? "border-[red]"
                  : "border-[#cacaca] sm768:border-[white]"
              }`}
            >
              <p
                className={`${
                  errors?.role
                    ? "border-[red]"
                    : "border-[#cacaca] sm768:border-[white]"
                } mb-2 border-b-[1px] pb-2`}
              >
                {errors?.role && (
                  <p className="text-[red]">What do you identify as?</p>
                )}
              </p>
              <div className="flex justify-between">
                <div
                  className={`p-2 border border-[#cacaca] cursor-pointer rounded sm:text-[14px] sm:grid flex sm935_and_md673:flex-col gap-2 ${
                    errors?.role
                      ? "border-[red]"
                      : "border-[#cacaca] sm768:border-[white]"
                  }`}
                >
                  <label htmlFor="Manager">Manager</label>
                  <input
                    {...register("role", {
                      validate: atLeastOneMediumChecked,
                    })}
                    type="checkbox"
                    label="Manager"
                    id={"Manager"}
                    value={"Manager"}
                    name="role"
                    className="relative top-[2px]"
                  />
                </div>

                <div
                  className={`p-2 border border-[#cacaca] cursor-pointer rounded sm:text-[14px] sm:grid flex sm935_and_md673:flex-col gap-2 ${
                    errors?.role
                      ? "border-[red]"
                      : "border-[#cacaca] sm768:border-[white]"
                  }`}
                >
                  <label htmlFor="Tenant">Tenant</label>
                  <input
                    {...register("role", {
                      validate: atLeastOneMediumChecked,
                    })}
                    type="checkbox"
                    name="role"
                    label="Tenant"
                    id="Tenant"
                    value={"Tenant"}
                    className="relative top-[2px]"
                  />
                </div>

                <div
                  className={`p-2 border border-[#cacaca] cursor-pointer rounded sm:text-[14px] sm:grid flex sm935_and_md673:flex-col gap-2 ${
                    errors?.role
                      ? "border-[red]"
                      : "border-[#cacaca] sm768:border-[white]"
                  }`}
                >
                  <label className="w-[max-content]" htmlFor="Property owner">
                    Property owner
                  </label>
                  <input
                    {...register("role", {
                      validate: atLeastOneMediumChecked,
                    })}
                    id="Property owner"
                    type="checkbox"
                    name="role"
                    value="Property owner"
                    className="relative top-[2px]"
                  />
                </div>
              </div>
            </div>

            <Button
              text={"Proceed"}
              className="m-auto block bg-[#000000] py-[16px] h-[64] text-[#fff] w-[208px]"
            />
          </div>
        </div>
      </form>
    </div>
  );
}
export default Register;
