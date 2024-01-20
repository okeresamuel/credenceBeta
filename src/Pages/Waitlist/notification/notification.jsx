import { Link } from "react-router-dom";
import Button from "../../../Components/Button/button";
import credenceLogoLarge from "../../../assets/svgs/credenceLogoLarge.svg";

const Notification = () => {
  return (
    <div className="bg-cover bg-center h-[100vh] bg-waitlist-bg overflow-hidden">
      <Link to={"/"}>
        <img
          src={credenceLogoLarge}
          className="sm:w-[160px] w-[200px] cursor-pointer"
          alt="Large credence Logo"
        />
      </Link>

      <div className="text-white sm:w-[90%] rounded md:w-[500px] border-[#292e32] absolute top-[50%] left-[50%] transform translate-y-[-50%] translate-x-[-50%] space-y-5 border p-5">
        <p className="text-xl font-Jakarta">You`re in! </p>
        <p className="leading-7">
          Thank you for providing your details. Your information has been
          successfully recorded in our database. We will notify you by email
          when we launch.
        </p>

        <Link to={"/"}>
          <Button
            className={
              "bg-[#151319] w-full mt-5 px-5 py-3 rounded flex justify-center items-center active:bg-[#232127]"
            }
            text={"OK"}
          />
        </Link>
      </div>
    </div>
  );
};

export default Notification;
