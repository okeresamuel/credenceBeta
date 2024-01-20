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
    sendInfo(userInfo);
  }

  useEffect(() => {
    console.log(data, error);
  }, [data, error]);

  function atLeastOneMediumChecked(selectedMediums) {
    return selectedMediums?.length > 0;
  }

  return (
    <div className="h-[100vh] w-[100vw] flex flex-col relative text-[#20272c] justify-evenly items-center">
      {/* form */}
      <form
        autoComplete="off"
        className="flex w-[100%] justify-start h-[100vh] space-x-10 items-centers"
        onSubmit={handleSubmit(registerUser)}
      >
        <img
          className="w-[50vw] object-cover"
          src={credenceSignupImage}
          alt=""
        />

        <div className="w-[50vw] pr-4  pt-6 pb-4 overflow-y-auto  relative">
          <div className="relative pr-5">
            <Link
              to={"/"}
              className="m-auto block text-center rounded-full cursor-pointer bg-[#f2f2f2] py-[16px] h-[64] text-[#000000] w-[180px]"
            >
              Return Home
            </Link>

            <h1 className="font-bold text-[32px] pb-6 pt-4">
              Complete your profile
            </h1>

            {/* email field */}
            <div className="pb-3">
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
                    ? "border-red-500 border block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                    : "focus:border-blue-500 border-[#cacaca] border block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                }`}
                type="email"
                placeholder="you@example.com"
              />
              <p className="text-red-600">{errors.email?.message}</p>
            </div>

            {/* firstName field */}
            <div className="pb-3">
              <input
                {...register("firstname", {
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
                    ? "border-red-500 border block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                    : "focus:border-blue-500 border border-[#cacaca] block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                }`}
                name="firstname"
                type="text"
                placeholder="First Name"
              />
              <p className="text-red-600">{errors.firstname?.message}</p>
            </div>

            {/* lastName field */}
            <div className="pb-3">
              <input
                {...register("lastname", {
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
                    ? "border-red-500 border block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                    : "focus:border-blue-500 border border-[#cacaca] block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                }`}
                name="lastname"
                type="text"
                placeholder="Last Name"
              />
              <p className="text-red-600">{errors.lastname?.message}</p>
            </div>

            {/* phone number field */}
            <div className="pb-3">
              <Controller
                control={control}
                name="phoneInput"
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
                        errors?.phoneInput?.message ? "1px solid red" : ""
                      }`,
                    }}
                    dropdownStyle={{
                      backgroundColor: "#fffeff",
                      color: "black",
                    }}
                    inputStyle={{
                      border: `${
                        errors?.phoneInput?.message ? "1px solid red" : ""
                      }`,
                    }}
                  />
                )}
              />
              <p className="text-red-600">{errors?.phoneInput?.message}</p>
            </div>

            {/* Password field */}
            <div className="pb-3">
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
                      "Password should not be less than 8 characters, should contain at least 1 uppercase letter, 1 lowercase letter, digits [0-9] special characters [@;&$%]",
                  },
                })}
                className={`${
                  errors.password?.message
                    ? "border-red-500 border block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                    : "focus:border-blue-500 border border-[#cacaca] block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                }`}
                type="password"
                placeholder="New Password"
              />
              <p className="text-red-600">{errors.password?.message}</p>
            </div>

            {/* confirm password field */}
            <div className="pb-3">
              <input
                {...register("confirmpassword", {
                  required: {
                    value: true,
                    message: "Confirm Password",
                  },
                  validate: (value) =>
                    value === watch("password") || "Passwords do not match",
                })}
                className={`${
                  errors.confirmpassword?.message
                    ? "border-red-500 border block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                    : "focus:border-blue-500 border border-[#cacaca] block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                }`}
                type="password"
                placeholder="Confirm Password"
              />
              <p className="text-red-600">{errors.confirmpassword?.message}</p>
            </div>

            {/* checkbox fields */}
            <div
              className={`px-3 py-[10px] rounded border-[1px] mb-3  ${
                errors?.checkbox ? "border-red-600" : "border-[#cacaca]"
              }`}
            >
              <p
                className={`${
                  errors?.checkbox ? "border-red-600" : "border-[#cacaca]"
                } mb-2 border-b-[1px] pb-2`}
              >
                {errors?.checkbox && (
                  <p className="text-red-600">What do you identify as?</p>
                )}
              </p>
              <div className="flex justify-between">
                <div
                  className={`p-2 border border-[#cacaca] cursor-pointer rounded sm:text-[14px] sm:grid flex gap-2 ${
                    errors?.checkbox ? "border-red-600" : "border-[#cacaca]"
                  }`}
                >
                  <label htmlFor="Manager">Manager</label>
                  <input
                    {...register("checkbox", {
                      validate: atLeastOneMediumChecked,
                    })}
                    type="checkbox"
                    label="Manager"
                    id={"Manager"}
                    value={"Manager"}
                    name="checkbox"
                    className="relative top-[2px]"
                  />
                </div>

                <div
                  className={`p-2 border border-[#cacaca] cursor-pointer rounded sm:text-[14px] sm:grid flex gap-2 ${
                    errors?.checkbox ? "border-red-600" : "border-[#cacaca]"
                  }`}
                >
                  <label htmlFor="Tenant">Tenant</label>
                  <input
                    {...register("checkbox", {
                      validate: atLeastOneMediumChecked,
                    })}
                    type="checkbox"
                    name="checkbox"
                    label="Tenant"
                    id="Tenant"
                    value={"Tenant"}
                    className="relative top-[2px]"
                  />
                </div>

                <div
                  className={`p-2 border border-[#cacaca] cursor-pointer rounded sm:text-[14px] sm:grid flex gap-2 ${
                    errors?.checkbox ? "border-red-600" : "border-[#cacaca]"
                  }`}
                >
                  <label htmlFor="Property owner">Property owner</label>
                  <input
                    {...register("checkbox", {
                      validate: atLeastOneMediumChecked,
                    })}
                    id="Property owner"
                    type="checkbox"
                    name="checkbox"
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
