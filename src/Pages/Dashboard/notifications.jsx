import Button from "../../Components/Button/button";
// import paymentSuccess from "../../assets/svgs/svgIcons/DashboardIcons/paymentSuccess.svg";
// import paymentDeclined from "../../assets/svgs/svgIcons/DashboardIcons/paymentDeclined.svg";
// import paymentPending from "../../assets/svgs/svgIcons/DashboardIcons/paymentPending.svg";
import { notifications } from "./Mockdata/notifications";

function Notifications() {
  return (
    <div className="bg-[#FFFFFF] sm:hidden space-y-4 w-[22vw] pl-4 pt-4 rounded-xl h-[calc(100vh-25px)]">
      <h1 className="bold text-[20px] pl-4 px-1">Notification</h1>
      <div className="space-y-4 overflow-y-scroll h-[75vh] ">
        {notifications.map((data, index) => {
          return (
            <div className="flex space-x-4 items-center" key={index}>
              <img className="w-[24px]" src={data.pic} alt="payment icon" />
              <p className="whitespace-nowrap overflow-hidden">
                {data.message}
              </p>
            </div>
          );
        })}
      </div>
      <div className="w-[100%] flex justify-center items-center">
        <Button
          className={"rounded-full py-2 px-6 border border-black text-black"}
          text={"Mark all as read"}
        />
      </div>
    </div>
  );
}

export default Notifications;
