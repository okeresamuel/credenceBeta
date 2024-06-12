import { useSelector } from "react-redux";
import Button from "../../Components/Button/button";
import filterIcon from "../../assets/svgs/svgIcons/DashboardIcons/filterIcon.svg";
import { useGetBillQuery } from "../../Features/AuthSlice/userApi";
import { useEffect } from "react";
import paymentSuccess from "../../assets/svgs/svgIcons/DashboardIcons/paymentSuccess.svg";
import paymentPending from "../../assets/svgs/svgIcons/DashboardIcons/paymentPending.svg";
import moment from "moment";
import AppLoader2 from "../../Components/Loader/AppLoader2";

function TransactionHistory({ billName }) {
  const { data, isLoading, isError, error } = useGetBillQuery();
  const { userDetails } = useSelector((state) => state.AuthSlice);

  function TransactionName(billName) {
    if (
      userDetails.role === "Property Owner" ||
      userDetails.role === "Manager" ||
      userDetails.role === "Exco" ||
      userDetails.role === "admin"
    ) {
      return billName[0];
    } else {
      return billName[1];
    }
  }

  useEffect(() => {
    console.log(data);
  }, [data]);

  return (
    <div className="bg-white rounded-xl h-[calc(100vh-214px)]">
      <div className="space-y-4 border-b">
        <div className="flex justify-between pt-[15px] px-[15px] items-end">
          <h1 className="font-bold sm500:text-[4.5vw] text-[20px] pt-2">
            {TransactionName(billName)}
          </h1>
          <Button
            icon={
              <img
                className="cursor-pointer"
                src={filterIcon}
                alt="filter icon"
              />
            }
          />
        </div>

        <div className="text-right px-[15px] pb-3">
          <Button
            className={
              "bg-gray-100 rounded-full py-1 px-2 border text-sm border-black"
            }
            text={"View All"}
          />
        </div>
      </div>

      {isLoading && (
        <div className="text-center mt-3">
          <p className="loading_Animation_signUp_page">Fetching Bills...</p>
        </div>
      )}
      {data?.data?.bills?.map((bills) => {
        return (
          <div
            key={bills?._id}
            className="flex space-x-5 mt-0 items-center p-4 border-b"
          >
            <div>
              <img
                className="w-[30px]"
                src={`${
                  bills.status === "Pending Bills"
                    ? paymentPending
                    : paymentSuccess
                }`}
                alt="logo"
              />
            </div>
            <div className="space-y-2 text-sm">
              <p className="font-bold">{bills?.billName}</p>
              <p>Frequency {bills?.frequency}</p>
              <div className="flex space-x-3">
                <p>Amount N{bills?.amount}</p>
                <p>
                  Due Date: {moment(bills?.dueDate).format("MMMM Do, YYYY")}
                </p>
              </div>
            </div>
          </div>
        );
      })}

      {/* /// */}
    </div>
  );
}

export default TransactionHistory;
