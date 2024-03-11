import { Link } from "react-router-dom";
import credenceForgetPasswordImage from "../../../../assets/svgs/credenceForgetPasswordImage.svg";

function Notification() {
  return (
    <div className="h-[100vh] flex flex-col relative text-[#20272c] justify-evenly items-center">
      {/* form */}
      <form className="flex justify-start w-[100%] space-x-6 sm768:space-x-0 h-[100vh] items-centers">
        <img
          className="w-[50vw] sm768:w-[100vw] object-cover"
          src={credenceForgetPasswordImage}
          alt="credence login image"
        />

        <div className="w-[90vw] sm768m:w-[95vw] sm768:h-[550px] sm768:rounded sm768:bg-[#000000a1] sm768:text-[white] p-5 sm768:absolute sm768:top-1/2 sm768:left-1/2 sm768:transform sm768:-translate-x-1/2 sm768:-translate-y-1/2 relative">
          <Link
            to={"/"}
            className="m-auto block text-center rounded-full cursor-pointer bg-[#f2f2f2] py-[16px] h-[64] text-[#000000] w-[180px]"
          >
            Return Home
          </Link>

          <div className="mt-[20px] absolute top-[50%] text-center w-[100%] left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <p className="pb-10 px-4">
              We just sent you an email containing further instructions.
            </p>
            <Link
              to={"/login"}
              className="m-auto block rounded-full bg-[#000000] py-[16px] h-[64] text-[#fff] w-[208px]"
            >
              Click here to login
            </Link>
          </div>
        </div>
      </form>
    </div>
  );
}

export default Notification;
