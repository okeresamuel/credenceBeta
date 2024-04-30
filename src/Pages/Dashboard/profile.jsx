import Button from "../../Components/Button/button";
import testProfilePic from "../../assets/svgs/credenceTestProfilePic.svg";
import overViewBtnIcon from "../../assets/svgs/svgIcons/DashboardIcons/overviewBtnIcon.svg";
import walletBtnIcon from "../../assets/svgs/svgIcons/DashboardIcons/walletBtnIcon.svg";
import payBtnIcon from "../../assets/svgs/svgIcons/DashboardIcons/payBtnIcon.svg";
import settingsBtnIcon from "../../assets/svgs/svgIcons/DashboardIcons/settingsBtnIcon.svg";
import dashboardBtnIcon from "../../assets/svgs/svgIcons/DashboardIcons/dashboardBtnIcon.svg";
import { useLocation, NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import ProfilePic from "./Components/profilePic";

function Profile() {
  const location = useLocation();

  const { userDetails } = useSelector((state) => state.AuthSlice);

  return (
    <div className="bg-[#FFFFFF] sm:w-0 w-[280px] rounded-xl h-fit sm:fixed sticky top-0">
      <div
        className={
          "text-center flex justify-center h-[246px] sm:hidden items-center"
        }
      >
        <ProfilePic details={userDetails} pic={testProfilePic} />
      </div>

      <div className="p-5 space-y-8 sm:space-y-0 sm:p-0 sm:fixed sm:h-[60px] sm:justify-around sm:items-center sm:w-[100vw] sm:bg-[white] sm:left-0 sm:bottom-0 sm:flex  overflow-hidden">
        <NavLink
          to={"/dashboard/overview"}
          className={`${
            location.pathname === "/dashboard/overview"
              ? "sm:block sm:p-0 sm:text-black sm:bg-white sm:space-x-0 sm:space-y-1 sm:text-[12px] flex space-x-5 cursor-pointer items-center text-white bg-black rounded-lg py-2 px-3"
              : "sm:block sm:p-0 sm:text-gray-400 sm:space-x-0 sm:space-y-1 sm:text-[12px] flex space-x-5 cursor-pointer items-center py-2 px-3"
          } relative bottom-[-2px]`}
        >
          <img
            className={`sm:m-auto sm:left-8 sm:bottom-[20px] ${
              location.pathname === "/dashboard/overview"
                ? "invert filter-[hue-rotate(180deg) sm:invert-0"
                : "sm:blur-[1px]"
            }`}
            src={overViewBtnIcon}
            alt=""
          />
          <Button text={"Overview"} />
        </NavLink>

        {/* Wallet btn */}
        <NavLink
          className={`${
            location.pathname === "/dashboard/wallet"
              ? "sm:block sm:p-0 sm:text-black sm:bg-white sm:space-x-0 sm:text-[12px] flex space-x-4 cursor-pointer items-center text-white bg-black rounded-lg py-2 px-3"
              : "sm:block sm:p-0 sm:text-gray-400 sm:space-x-0 sm:text-[12px] flex space-x-4 cursor-pointer items-center py-2 px-3"
          }`}
          to={"/dashboard/wallet"}
        >
          <img
            className={`relative  sm:m-auto sm:left-0 left-[-2px] ${
              location.pathname === "/dashboard/wallet"
                ? "invert filter-[hue-rotate(180deg) sm:invert-0"
                : "sm:blur-[1px]"
            }`}
            src={walletBtnIcon}
            alt=""
          />
          <Button text={"Wallet"} />
        </NavLink>

        {/* Settings pay */}
        <NavLink
          className={`${
            location.pathname === "/dashboard/pay"
              ? "sm:block sm:p-0 sm:space-x-0 sm:text-black sm:bg-white sm:text-[12px] flex space-x-5 cursor-pointer items-center text-white bg-black rounded-lg py-2 px-3"
              : "sm:block sm:p-0 sm:text-gray-400 sm:space-x-0 sm:text-[12px]  flex space-x-5 cursor-pointer items-center py-2 px-3"
          } relative bottom-[-2px]`}
          to={"/dashboard/pay"}
        >
          <img
            className={`relative sm:mb-1 sm:m-auto sm:left-0 left-[-2px] ${
              location.pathname === "/dashboard/pay"
                ? "invert filter-[hue-rotate(180deg) sm:invert-0"
                : "sm:blur-[1px]"
            }`}
            src={payBtnIcon}
            alt=""
          />
          <Button text={"Pay"} />
        </NavLink>

        {/* Settings btn */}
        <NavLink
          to={"/dashboard/settings"}
          className={`${
            location.pathname === "/dashboard/settings"
              ? "sm:block sm:p-0 sm:space-x-0  sm:text-black sm:bg-white sm:text-[12px] flex space-x-4 cursor-pointer items-center text-white bg-black rounded-lg py-2 px-3"
              : "sm:block sm:p-0 sm:space-x-0 sm:text-gray-400 sm:text-[12px] flex space-x-4 cursor-pointer items-center py-2 px-3"
          }`}
        >
          <img
            className={`relative  sm:m-auto sm:left-0 left-[-4px] ${
              location.pathname === "/dashboard/settings"
                ? "invert filter-[hue-rotate(180deg) sm:invert-0"
                : "sm:blur-[1.5px]"
            }`}
            src={settingsBtnIcon}
            alt=""
          />
          <Button text={"Settings"} />
        </NavLink>

        {userDetails.role === "admin" && (
          <NavLink
            to={"/dashboard/admin"}
            className={`${
              location.pathname === "/dashboard/admin"
                ? "sm:block sm:p-0 sm:space-x-0  sm:text-black sm:bg-white sm:text-[12px] flex space-x-4 cursor-pointer items-center text-white bg-black rounded-lg py-2 px-3"
                : "sm:block sm:p-0 sm:space-x-0 sm:text-gray-400 sm:text-[12px] flex space-x-4 cursor-pointer items-center py-2 px-3"
            }`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="25"
              height="25"
              fill="black"
              className={`relative sm:m-auto sm:left-0 left-[-4px] ${
                location.pathname === "/dashboard/admin"
                  ? "invert filter-[hue-rotate(180deg) sm:invert-0"
                  : "sm:blur-[1.5px]"
              }`}
              viewBox="0 0 16 16"
            >
              <path d="M12.5 16a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7m1.679-4.493-1.335 2.226a.75.75 0 0 1-1.174.144l-.774-.773a.5.5 0 0 1 .708-.708l.547.548 1.17-1.951a.5.5 0 1 1 .858.514M11 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0M8 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4" />
              <path d="M8.256 14a4.5 4.5 0 0 1-.229-1.004H3c.001-.246.154-.986.832-1.664C4.484 10.68 5.711 10 8 10q.39 0 .74.025c.226-.341.496-.65.804-.918Q8.844 9.002 8 9c-5 0-6 3-6 4s1 1 1 1z" />
            </svg>

            <Button className={"relative top-[1px]"} text={"Admin"} />
          </NavLink>
        )}

        <NavLink
          to={"/login"}
          className="sm:hidden sm:p-0 sm:space-x-0 sm:text-[12px] flex space-x-4 cursor-pointer items-center py-2 px-3"
        >
          <img
            className="relative sm:m-auto sm:left-0 left-[-3px]"
            src={dashboardBtnIcon}
            alt=""
          />
          <Button text={"Logout"} />
        </NavLink>
      </div>
    </div>
  );
}

export default Profile;
