import Button from "../../Components/Button/button";
import overViewBtnIcon from "../../assets/svgs/svgIcons/DashboardIcons/overviewBtnIcon.svg";
import walletBtnIcon from "../../assets/svgs/svgIcons/DashboardIcons/walletBtnIcon.svg";
import payBtnIcon from "../../assets/svgs/svgIcons/DashboardIcons/payBtnIcon.svg";
import settingsBtnIcon from "../../assets/svgs/svgIcons/DashboardIcons/settingsBtnIcon.svg";
import dashboardBtnIcon from "../../assets/svgs/svgIcons/DashboardIcons/dashboardBtnIcon.svg";
import { useLocation, NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import ProfilePic from "./Components/profilePic";
import Model from "../../Components/Modal/modal";
import { useEffect, useState } from "react";
import { useLogoutMutation } from "../../Features/AuthSlice/authApi";
import AppLoader2 from "../../Components/Loader/AppLoader2";

function Profile() {
  const location = useLocation();
  const [openSignOutModal, setOpenSignOutModal] = useState(false);
  const { userDetails } = useSelector((state) => state.AuthSlice);

  // if logout is successfull navigate user to loginpage
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [logout, { isLoading, isSuccess, data, error }] =
    useLogoutMutation();
  useEffect(() => {
    if (data && isSuccess && data.status === "success") {
      navigate("/");
    }
  }, [data, error, navigate, isSuccess]);

  return (
    <>
    {userDetails.role !== "admin" ? <div className="bg-[#FFFFFF] sm:w-0 w-[280px] rounded-xl h-fit sm:fixed sticky top-0">
      <div
        className={
          "text-center flex justify-center h-[246px] sm:hidden items-center"
        }
      >
        <ProfilePic details={userDetails} pic={userDetails?.profileImage} />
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

        <div className="sm:hidden sm:p-0 sm:space-x-0 sm:text-[12px] flex space-x-4 cursor-pointer items-center py-2 px-3">
          <img
            className="relative sm:m-auto sm:left-0 left-[-3px]"
            src={dashboardBtnIcon}
            alt=""
          />
          <Button
            text={"Sign Out"}
            onClick={() => {
              setOpenSignOutModal(true);
            }}
          />

          {/* display signout model */}
          <Model
            isOpened={openSignOutModal}
            toggleModel={setOpenSignOutModal}
            btnTextCancle={"Cancle"}
            btnTextContinue={"Sign Out"}
          >
            <div className="space-y-4">
              <p> Are you sure you want to sign out?</p>
              <div className="flex justify-around items-center p-1">
                {isLoading ? (
                  <AppLoader2 />
                ) : (
                  <>
                    <Button
                      text={"Cancle"}
                      className="bg-[#000000] rounded-md w-[30%] p-2 text-[#fff] disabled"
                      onClick={() => setOpenSignOutModal(!openSignOutModal)}
                    />
                    <Button
                      text={"Sign Out"}
                      className="bg-[#DE3730] w-[30%] rounded-md p-2 text-[#fff]"
                      onClick={() => dispatch(logout)}
                    />
                  </>
                )}
              </div>
            </div>
          </Model>
        </div>
      </div>
    </div> : null}
    
    </>
    
  );
}

export default Profile;
