import HeaderBgImage from "../../assets/svgs/credenceDashboardHeaderBg.svg";
import Button from "../../Components/Button/button";
import { Link, Outlet } from "react-router-dom";
import Profile from "./profile";
import Notifications from "./notifications";
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useLayoutEffect, useState } from "react";
import { useSelector } from "react-redux";

function Dashboard() {
  const location = useLocation();
  const navigate = useNavigate();
  const { userDetails } = useSelector((state) => state.AuthSlice);

  //check if user is an admin  and route to admin dashboard
  useLayoutEffect(() => {
    if (userDetails.role === "admin") {
      navigate("/admin");
    }
  }, []);

  console.log(userDetails);

  // Hide and show user balance
  const [persistshowBalance, setShowBalance] = useState(
    JSON.parse(localStorage.getItem("bl") || false)
  );
  useEffect(() => {
    localStorage.setItem("bl", JSON.stringify(persistshowBalance));
  }, [persistshowBalance]);

  // Add commas  to user balance.
  function numberWithCommas(x) {
    return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  function Bills() {
    if (
      userDetails.role === "Property Owner" ||
      userDetails.role === "Manager" ||
      userDetails.role === "Exco" ||
      userDetails.role === "admin"
    ) {
      return "Create Bills";
    } else {
      return "Pay Bills";
    }
  }

  // Navigating to bills page
  function navigateCreateBillPage() {
    if (
      userDetails.role === "Property Owner" ||
      userDetails.role === "Manager" ||
      userDetails.role === "Exco" ||
      userDetails.role === "admin"
    ) {
      return "/dashboard/createbill";
    } else {
      return "/dashboard/pay";
    }
  }

  return (
    <div className="bg-[#f1f4f3] relative h-[100vh]">
      <img src={HeaderBgImage} alt="background image" />
      <section className="flex justify-center gap-5 h-[100vh] overflow-hidden overflow-y-auto px-3 pt-5 absolute top-[-1px] w-[100%]">
        <Profile />

        {/* payments section*/}
        <div
          className={`space-y-5  ${
            location.pathname === "/dashboard/pay" ||
            location.pathname === "/dashboard/wallet"
              ? "w-[56vw]"
              : "w-[50vw]"
          } w-[50vw] sm:w-[100vw] h-fit sm:mb-[70px] mb-6`}
        >
          {location.pathname === "/dashboard/pay" ||
          location.pathname === "/dashboard/wallet" ||
          location.pathname === "/dashboard/overview" ? (
            <section
              className={`text-white ${
                location.pathname === "/dashboard/pay" ||
                location.pathname === "/dashboard/wallet"
                  ? "w-[56vw]"
                  : "w-[50vw]"
              } w-[50vw] sm:w-[100%] rounded-xl bg-cover bg-center bg-dashboardBlackBgImage`}
            >
              <div className={`p-5 space-y-10`}>
                <div className="relative">
                  {/* notification icon */}
                  {location.pathname !== "/dashboard/overview" && (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="currentColor"
                      className="absolute right-0 top-0 w-5"
                      viewBox="0 0 16 16"
                    >
                      <path d="M8 16a2 2 0 0 0 2-2H6a2 2 0 0 0 2 2M8 1.918l-.797.161A4 4 0 0 0 4 6c0 .628-.134 2.197-.459 3.742-.16.767-.376 1.566-.663 2.258h10.244c-.287-.692-.502-1.49-.663-2.258C12.134 8.197 12 6.628 12 6a4 4 0 0 0-3.203-3.92zM14.22 12c.223.447.481.801.78 1H1c.299-.199.557-.553.78-1C2.68 10.2 3 6.88 3 6c0-2.42 1.72-4.44 4.005-4.901a1 1 0 1 1 1.99 0A5 5 0 0 1 13 6c0 .88.32 4.2 1.22 6" />
                    </svg>
                  )}
                  {/* toggle balance button */}
                  <label
                    htmlFor="toggleBalance"
                    className="w-fit cursor-pointer flex items-center gap-7"
                  >
                    <p className="font-bold text-[20px]">Wallet Balance</p>
                    <input
                      type="checkbox"
                      hidden
                      id="toggleBalance"
                      checked={persistshowBalance}
                      onChange={(e) => setShowBalance(e.target.checked)}
                    />
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="currentColor"
                      className={`${persistshowBalance && "hidden"} w-5`}
                      viewBox="0 0 16 16"
                    >
                      <path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8M1.173 8a13 13 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5s3.879 1.168 5.168 2.457A13 13 0 0 1 14.828 8q-.086.13-.195.288c-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5s-3.879-1.168-5.168-2.457A13 13 0 0 1 1.172 8z" />
                      <path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5M4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0" />
                    </svg>

                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="currentColor"
                      className={`${!persistshowBalance && "hidden"} w-5`}
                      viewBox="0 0 16 16"
                    >
                      <path d="M13.359 11.238C15.06 9.72 16 8 16 8s-3-5.5-8-5.5a7 7 0 0 0-2.79.588l.77.771A6 6 0 0 1 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13 13 0 0 1 14.828 8q-.086.13-.195.288c-.335.48-.83 1.12-1.465 1.755q-.247.248-.517.486z" />
                      <path d="M11.297 9.176a3.5 3.5 0 0 0-4.474-4.474l.823.823a2.5 2.5 0 0 1 2.829 2.829zm-2.943 1.299.822.822a3.5 3.5 0 0 1-4.474-4.474l.823.823a2.5 2.5 0 0 0 2.829 2.829" />
                      <path d="M3.35 5.47q-.27.24-.518.487A13 13 0 0 0 1.172 8l.195.288c.335.48.83 1.12 1.465 1.755C4.121 11.332 5.881 12.5 8 12.5c.716 0 1.39-.133 2.02-.36l.77.772A7 7 0 0 1 8 13.5C3 13.5 0 8 0 8s.939-1.721 2.641-3.238l.708.709zm10.296 8.884-12-12 .708-.708 12 12z" />
                    </svg>
                  </label>

                  <h1
                    className={`font-bold cursor-pointer text-[35px] pt-2 sm:text-[35px] filter ${
                      persistshowBalance && "blur-md"
                    }`}
                  >
                    {numberWithCommas("1000000.00")}
                  </h1>
                </div>

                <div
                  className={`flex ${
                    location.pathname === "/dashboard/pay"
                      ? "justify-end"
                      : "flex justify-between"
                  }`}
                >
                  {/* "/dashboard/pay" : "/dashboard/createBill" */}
                  {location.pathname === "/dashboard/pay" ? null : (
                    <Link to={`${navigateCreateBillPage()}`}>
                      <Button
                        className="bg-[#DB004F] py-[10px] sm:text-[14px] text-[#fff] sm:w-[110px] w-[150px] hover:bg-transparent text-sm shadow-sm hover:shadow-lg font-medium tracking-wider border-2 border-red-500 hover:border-red-500 hover:text-red-500 rounded-full transition ease-in duration-300"
                        text={Bills()}
                      />
                    </Link>
                  )}
                  <Button
                    className="bg-[#ffff] py-[10px] sm:text-[14px] text-[#000000] sm:w-[110px] w-[150px] text-sm shadow-sm font-medium tracking-wider border-2 border-gray-600 hover:border-white rounded-full hover:shadow-lg hover:bg-transparent hover:text-white transition ease-in duration-300"
                    text={"Fund Wallet"}
                  />
                </div>
              </div>
            </section>
          ) : null}
          <Outlet />
        </div>

        {location?.pathname === "/dashboard/overview" ? (
          <Notifications />
        ) : null}
      </section>
    </div>
  );
}

export default Dashboard;
