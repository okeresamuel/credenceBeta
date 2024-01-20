import { Link } from "react-router-dom";
import Button from "../../../../Components/Button/button";
import credenceForgetPasswordImage from "../../../../assets/svgs/credenceForgetPasswordImage.svg";

function Notification() {
  return (
    <div className="h-[100vh] flex flex-col relative text-[#20272c] justify-evenly items-center">
      {/* form */}
      <form className="flex justify-start w-[100%] space-x-10 h-[100vh] items-centers">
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

          <div className="mt-[20px] absolute top-[50%] text-center w-[100%] left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <p className="pb-10">
              A password reset link has been sent to your mail
            </p>
            <Link to={"/login"} className="m-auto block rounded-full bg-[#000000] py-[16px] h-[64] text-[#fff] w-[208px]">
              Click here to login
            </Link>
          </div>
        </div>
      </form>
    </div>
  );
}

export default Notification;
