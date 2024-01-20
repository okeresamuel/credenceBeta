import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import Button from "../../../Components/Button/button";
import credenceForgetPasswordImage from "../../../assets/svgs/credenceForgetPasswordImage.svg";

function ForgotPassword() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setFocus,
    reset,
  } = useForm();

  function sendEmail(data) {
    console.log(data);
  }

  return (
    <div className="h-[100vh] flex flex-col relative text-[#20272c] justify-evenly items-center">
      {/* form */}
      <form
        autoComplete="off"
        className="flex justify-start w-[100%] space-x-10 h-[100vh] items-centers"
        onSubmit={handleSubmit(sendEmail)}
      >
        <img
          className="w-[50vw] object-cover"
          src={credenceForgetPasswordImage}
          alt="credence login image"
        />

        <div className="w-[40vw] pt-5 relative">
          <Link
            to={"/"}
            className="m-auto block text-center rounded-full cursor-pointer bg-[#f2f2f2] py-[16px] h-[64] text-[#000000] w-[180px]"
          >
            Return Home
          </Link>

          <div className="mt-[40px] absolute top-[50%] w-[100%] left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <h1 className="font-bold text-[52px] pb-6 w-[max-content]">
              Forgot Password
            </h1>
            <div className="mb-10">
              <input
                {...register("email", {
                  required: {
                    value: true,
                    message: "Email is missing.",
                  },
                })}
                className={`${
                  errors.email?.message
                    ? "border-red-500 border block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                    : "focus:border-blue-500 border block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                }`}
                name="email"
                type="email"
                placeholder="Email Address"
              />
              <p className="text-red-600 pt-2">{errors.email?.message}</p>
            </div>

            <Button
              text={"Reset"}
              className="m-auto block bg-[#000000] py-[16px] h-[64] text-[#fff] w-[208px]"
            />
          </div>
        </div>
      </form>
    </div>
  );
}

export default ForgotPassword;
