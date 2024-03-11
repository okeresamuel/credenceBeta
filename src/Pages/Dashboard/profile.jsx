import Button from "../../Components/Button/button";
import testProfilePic from "../../assets/svgs/credenceTestProfilePic.svg";
import overViewBtnIcon from "../../assets/svgs/svgIcons/DashboardIcons/overviewBtnIcon.svg";
import walletBtnIcon from "../../assets/svgs/svgIcons/DashboardIcons/walletBtnIcon.svg";
import payBtnIcon from "../../assets/svgs/svgIcons/DashboardIcons/payBtnIcon.svg";
import settingsBtnIcon from "../../assets/svgs/svgIcons/DashboardIcons/settingsBtnIcon.svg";
import dashboardBtnIcon from "../../assets/svgs/svgIcons/DashboardIcons/dashboardBtnIcon.svg";
import { useLocation, NavLink } from "react-router-dom";

function Profile() {
  const location = useLocation();

  return (
    <div className="bg-[#FFFFFF] sm:w-0 w-[280px] rounded-xl h-fit sm:fixed sticky top-0">
      <div className="text-center h-[246px] flex justify-center items-center">
        <div className="space-y-3 sm:hidden">
          <img src={testProfilePic} className="m-auto " alt="test pic" />
          <p>David Okechukwu</p>
        </div>
      </div>

      {/* eft: 0px;
    position: fixed;
    height: 60px;
    bottom: 0px;
    width: 100vw;
    background: aqua;
    z-index: 31px;
    z-index: -3px;
    display: flex;
    justify-content: space-evenly;
    align-items: center; */}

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

        <NavLink
          to={"/settings"}
          className={`${
            location.pathname === "/dashboard/settings"
              ? "sm:block sm:p-0 sm:space-x-0 sm:text-[12px] flex space-x-4 cursor-pointer items-center text-white bg-black rounded-lg py-2 px-3"
              : "sm:block sm:p-0 sm:space-x-0 sm:text-gray-400 sm:text-[12px] flex space-x-4 cursor-pointer items-center py-2 px-3"
          }`}
        >
          <img
            className="relative sm:m-auto sm:left-0 left-[-3px]"
            style={{
              filter: `${
                location.pathname === "/dashboard/settings"
                  ? "invert(1) hue-rotate(180deg)"
                  : ""
              }`,
            }}
            src={settingsBtnIcon}
            alt=""
          />
          <Button text={"Settings"} />
        </NavLink>

        <div className="sm:hidden sm:p-0 sm:space-x-0 sm:text-[12px] flex space-x-4 cursor-pointer items-center py-2 px-3">
          <img
            className="relative sm:m-auto sm:left-0 left-[-3px]"
            src={dashboardBtnIcon}
            alt=""
          />
          <Button text={"Logout"} />
        </div>
      </div>
    </div>
  );
}

export default Profile;
