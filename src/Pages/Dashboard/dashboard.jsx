import HeaderBgImage from "../../assets/svgs/credenceDashboardHeaderBg.svg";
import Button from "../../Components/Button/button";
import { Link, Outlet } from "react-router-dom";
import Profile from "./profile";
import Notifications from "./notifications";
import { useLocation } from "react-router-dom";

function Dashboard() {
  const location = useLocation();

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
          <section
            className={`text-white ${
              location.pathname === "/dashboard/pay" ||
              location.pathname === "/dashboard/wallet"
                ? "w-[56vw]"
                : "w-[50vw]"
            } w-[50vw] sm:w-[100%] rounded-xl bg-cover bg-center bg-dashboardBlackBgImage`}
          >
            <div className="p-5 space-y-10">
              <div>
                <p className="font-bold text-[20px]">Wallet Balance</p>
                <h1 className="font-bold cursor-pointer text-[48px] filter blur-[10px]">
                  {"₦243,995.90"}
                </h1>
              </div>

              <div
                className={`flex ${
                  location.pathname === "/dashboard/pay"
                    ? "justify-end"
                    : "flex justify-between"
                }`}
              >
                {location.pathname === "/dashboard/pay" ? null : (
                  <Link to={"/dashboard/pay"}>
                    <Button
                      className="bg-[#DB004F] py-[10px] h-[64] sm:w-[100px] sm:text-[14px] text-[#fff] w-[150px]"
                      text={"Pay Bills"}
                    />
                  </Link>
                )}
                <Button
                  className="bg-[#ffff] py-[10px] h-[64] sm:w-[100px] sm:text-[14px] text-[#000000] w-[150px]"
                  text={"Fund Wallet"}
                />
              </div>
            </div>
          </section>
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
