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
        className="flex justify-start w-[100%] space-x-6 sm768:space-x-0 h-[100vh] items-centers"
        onSubmit={handleSubmit(sendEmail)}
      >
        <img
          className="w-[50vw] sm768:w-[100vw] object-cover"
          src={credenceForgetPasswordImage}
          alt="credence login image"
        />

        <div className="w-[90vw] sm768m:w-[95vw] sm768:h-[550px] sm768:rounded sm768:bg-[#0000003b] sm768:text-[white] p-5 sm768:absolute sm768:top-1/2 sm768:left-1/2 sm768:transform sm768:-translate-x-1/2 sm768:-translate-y-1/2 relative">
          <Link
            to={"/"}
            className="m-auto block text-center rounded-full cursor-pointer bg-[#f2f2f2] py-[16px] h-[64] text-[#000000] w-[180px]"
          >
            Return Home
          </Link>

          <div className="mt-[40px] p-5 pr-10 absolute top-[50%] w-[100%] left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <h1 className="font-bold text-[5vw] sm768:text-[8vw] pb-6 w-[max-content]">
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
                    ? "border-[red] border block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                    : "focus:border-blue-500 border block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                }`}
                name="email"
                type="email"
                placeholder="Email Address"
              />
              <p className="text-[red] pt-2">{errors.email?.message}</p>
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
