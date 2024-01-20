import credenceLoginImage from "../../../assets/svgs/credenceLoginImage.svg";
import Checkbox from "../../../Components/Checkbox/checkBox";
import { Link } from "react-router-dom";
import Button from "../../../Components/Button/button";
import { useForm } from "react-hook-form";

function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setFocus,
    reset,
  } = useForm();

  function loginUser(data) {
    console.log(data);
  }

  return (
    <div className="h-[100vh] flex flex-col relative text-[#20272c] justify-evenly items-center">
      {/* form */}
      <form
        autoComplete="off"
        className="flex justify-start w-[100%] space-x-10 h-[100vh] items-centers"
        onSubmit={handleSubmit(loginUser)}
      >
        <img
          className="w-[50vw] object-cover"
          src={credenceLoginImage}
          alt=""
        />

        <div className="w-[40vw] pt-5 relative">
          <Link
            to={"/"}
            className="m-auto block text-center rounded-full cursor-pointer bg-[#f2f2f2] py-[16px] h-[64] text-[#000000] w-[180px]"
          >
            Return Home
          </Link>

          <div className="mt-[58px] absolute top-[50%] w-[100%] left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <h1 className="font-bold text-[52px] pb-6">Login</h1>
            <div className="pb-3">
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
                placeholder="Email"
              />
              <p className="text-red-600">{errors.email?.message}</p>
            </div>

            <div>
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
              <p className="text-red-600">{errors.password?.message}</p>
            </div>

            <div className="flex pt-5 pb-10 justify-between">
              <div>
                <Checkbox id={'checkbox'} className={"pr-2"} />
                <label htmlFor="checkbox">Remember Me</label>
              </div>

              <Link to={"/forgotpassword"}>Forgot Password?</Link>
            </div>

            <Button
              text={"Login to Dashboard"}
              className="m-auto block bg-[#000000] py-[16px] h-[64] text-[#fff] w-[208px]"
            />
          </div>
        </div>
      </form>
    </div>
  );
}

export default Login;
