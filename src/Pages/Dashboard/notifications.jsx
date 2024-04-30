import Button from "../../Components/Button/button";
import { notifications } from "./Mockdata/notifications";
import { useLocation } from "react-router-dom";

function Notifications() {
  const location = useLocation();

  return (
    <div
      className={`bg-[#FFFFFF] sm:hidden space-y-4 w-[22vw] pl-4 pt-4 sticky top-0 rounded-xl h-max`}
    >
      <h1 className="bold text-[20px] pl-4 px-1">Notification</h1>
      <div className="space-y-4 overflow-y-scroll h-[75vh] ">
        {notifications?.map((data, index) => {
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
          className={
            "rounded-full py-2 relative top-[-5px] px-6 border border-black text-black"
          }
          text={"Mark all as read"}
        />
      </div>
    </div>
  );
}

export default Notifications;
