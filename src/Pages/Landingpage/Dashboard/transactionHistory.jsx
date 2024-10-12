import { useSelector } from "react-redux";
import Button from "../../Components/Button/button";
import filterIcon from "../../assets/svgs/svgIcons/DashboardIcons/filterIcon.svg";
import { useGetBillQuery } from "../../Features/AuthSlice/userApi";
import { useEffect, useState } from "react";
import paymentSuccess from "../../assets/svgs/svgIcons/DashboardIcons/paymentSuccess.svg";
import paymentPending from "../../assets/svgs/svgIcons/DashboardIcons/paymentPending.svg";
import moment from "moment";
import AppLoader2 from "../../Components/Loader/AppLoader2";
import Model from "../../Components/Modal/modal";
import { Bills } from "./Mockdata/bill";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function TransactionHistory({ billName }) {
  const { data, isLoading, isError, error } = useGetBillQuery();
  const navigate = useNavigate();
  const { userDetails } = useSelector((state) => state.AuthSlice);
  const [filterSuggestions, setFilterSuggestions] = useState(false);

  function TransactionName(billName) {
    if (
      userDetails.role === "Property Owner" ||
      userDetails.role === "Property Manager" ||
      userDetails.role === "Exco"
    ) {
      return billName[0];
    } else {
      return billName[1];
    }
  }

  // add commas to numbers
  function numberWithCommas(x) {
    return x?.toString()?.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  // finding paid and unpaid bills
  function UnpaidBills() {
    if (TransactionName(billName) === "Created Bills") {
      // filter for unpaid bills
      const unpaidBills = data?.data.bills.filter(
        (bill) => bill.status === "Unpaid"
      );

      if (unpaidBills?.length === 0) {
        return (
          <p className="text-center pb-3 m-4 mt-5">
            You have not created a bill!
          </p>
        );
      } else if (unpaidBills?.length > 0) {
        return unpaidBills?.map((bill) => (
          <div
            key={bill._id}
            className="flex space-x-5 mt-0 items-center cursor-pointer p-4 border-b"
          >
            <div>
              <img className="w-[30px]" src={paymentPending} alt="logo" />
            </div>
            <div className="space-y-2 text-sm">
              <p className="font-bold">{bill.billName}</p>
              <p>Frequency {bill.frequency}</p>
              <div className="flex space-x-3">
                <p>&#8358;{numberWithCommas(bill.amount)}</p>
                <p>Due Date: {moment(bill.dueDate).format("MMMM Do, YYYY")}</p>
              </div>
            </div>
          </div>
        ));
      }
    }
  }

  function PaidBills() {
    if (TransactionName(billName) === "Paid Bills") {
      // filter for unpaid bills
      const paidBills = data?.data?.bills.filter(
        (bill) => bill.status === "Paid"
      );

      if (paidBills?.length === 0) {
        return (
          <p className="text-center pb-3 m-4 mt-5">
            You have no Paid bills to show!
          </p>
        );
      } else if (paidBills?.length > 0) {
        return paidBills?.map((bill) => (
          <div
            key={bill._id}
            className="flex space-x-5 mt-0 cursor-pointer items-center p-4 border-b"
          >
            <div>
              <img className="w-[30px]" src={paymentPending} alt="logo" />
            </div>
            <div className="space-y-2 text-sm">
              <p className="font-bold">{bill.billName}</p>
              <p>Frequency {bill.frequency}</p>
              <div className="flex space-x-3">
                <p>&#8358;{numberWithCommas(bill.amount)}</p>
                <p>Due Date: {moment(bill.dueDate).format("MMMM Do, YYYY")}</p>
              </div>
            </div>
          </div>
        ));
      }
    }
  }

  function categorizePendingBills(pendingBills, clickedBill) {
    const categorizedBill = pendingBills?.filter(
      (pendingBills) => pendingBills.category === clickedBill.category
    );
    //place clicked bill as first bill
    let sortedCategorizedBill = categorizedBill?.sort((a, b) => {
      if (a._id === clickedBill._id) return -1;
      if (b._id === clickedBill._id) return 1;
      return 0;
    });
    navigate("/dashboard/pay", { state: sortedCategorizedBill });
  }

  // filter for pending bills for residents
  function PendingBills() {
    if (TransactionName(billName) === "Pending Bills") {
      const pendingBills = Bills?.filter((bill) => bill.status === "Unpaid");

      if (pendingBills?.length === 0) {
        return (
          <p className="text-center pb-3 m-4 mt-5">
            You have no pending bills to show!
          </p>
        );
      } else if (pendingBills?.length > 0) {
        return pendingBills?.map((bill) => (
          <div
            key={bill?._id}
            className="flex cursor-pointer space-x-5 mt-0 items-center p-4 border-b"
            onClick={() => {
              categorizePendingBills(pendingBills, bill);
            }}
          >
            <div>
              <img className="w-[30px]" src={paymentPending} alt="logo" />
            </div>
            <div className="space-y-2 text-sm">
              <p className="font-bold">{bill.billName}</p>
              <p>Frequency {bill.frequency}</p>
              <div className="flex space-x-3">
                <p>&#8358;{numberWithCommas(bill.amount)}</p>
                <p>Due Date: {moment(bill.dueDate).format("MMMM Do, YYYY")}</p>
              </div>
            </div>
          </div>
        ));
      }
    }
  }

  function TransactionHistory() {
    if (TransactionName(billName) === "Transaction History") {
      // filter for unpaid bills
      const transactionHistory = data?.data.bills.filter(
        (bill) => bill.status === "Transaction History"
      );

      if (transactionHistory?.length === 0) {
        return (
          <p className="text-center pb-3 m-4 mt-5">
            You have no transaction history!
          </p>
        );
      } else if (transactionHistory?.length > 0) {
        return transactionHistory?.map((bill) => (
          <div
            key={bill._id}
            className="flex space-x-5 mt-0 cursor-pointer items-center p-4 border-b"
          >
            <div>
              <img className="w-[30px]" src={paymentPending} alt="logo" />
            </div>
            <div className="space-y-2 text-sm">
              <p className="font-bold">{bill.billName}</p>
              <p>Frequency {bill.frequency}</p>
              <div className="flex space-x-3">
                <p>&#8358;{bill.amount}</p>
                <p>Due Date: {moment(bill.dueDate).format("MMMM Do, YYYY")}</p>
              </div>
            </div>
          </div>
        ));
      }
    }
  }

  return (
    <div className="bg-white rounded-xl h-[calc(100vhpx)]">
      <div className="space-y-4 border-b">
        <div className="flex justify-between pt-[15px] px-[15px] items-end">
          <h1 className="font-bold sm500:text-[4.5vw] text-[20px] pt-2">
            {TransactionName(billName)}
          </h1>

          <div className="relative inline-block text-left">
            <div>
              <Button
                onClick={() => {
                  setFilterSuggestions(true);
                }}
                icon={
                  <img
                    className="cursor-pointer"
                    src={filterIcon}
                    alt="filter icon"
                  />
                }
              />
            </div>

            {filterSuggestions && (
              <div
                className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none"
                role="menu"
                aria-orientation="vertical"
                aria-labelledby="menu-button"
                tabIndex="-1"
              >
                <p
                  className="flex justify-between px-4 border-b-2 py-2 text-sm text-gray-700"
                  role="menuitem"
                  tabIndex="-1"
                  id="menu-item-0"
                >
                  <span> filter by:</span>
                  <svg
                    onClick={() => {
                      setFilterSuggestions(!filterSuggestions);
                    }}
                    xmlns="http://www.w3.org/2000/svg"
                    width="25"
                    height="25"
                    fill="currentColor"
                    className="cursor-pointer"
                    viewBox="0 0 16 16"
                  >
                    <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708" />
                  </svg>
                </p>
                <div className="py-1" role="none">
                  <a
                    href="#"
                    className="block px-4 py-2 text-sm text-gray-700"
                    role="menuitem"
                    tabIndex="-1"
                    id="menu-item-0"
                  >
                    Monthly
                  </a>
                  <a
                    href="#"
                    className="block px-4 py-2 text-sm text-gray-700"
                    role="menuitem"
                    tabIndex="-1"
                    id="menu-item-1"
                  >
                    Quarterly
                  </a>
                  <a
                    href="#"
                    className="block px-4 py-2 text-sm text-gray-700"
                    role="menuitem"
                    tabIndex="-1"
                    id="menu-item-2"
                  >
                    One-time
                  </a>

                  <a
                    href="#"
                    className="block px-4 py-2 text-sm text-gray-700"
                    role="menuitem"
                    tabIndex="-1"
                    id="menu-item-2"
                  >
                    Annual
                  </a>
                  <a
                    href="#"
                    className="block px-4 py-2 text-sm text-gray-700"
                    role="menuitem"
                    tabIndex="-1"
                    id="menu-item-2"
                  >
                    Biannual
                  </a>
                </div>
              </div>
            )}
          </div>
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

      <UnpaidBills />
      <PaidBills />
      <PendingBills />
      <TransactionHistory />

      {isLoading && (
        <div className="text-center mt-3">
          <p className="loading_Animation_signUp_page pb-3">
            Fetching Bills...
          </p>
        </div>
      )}
    </div>
  );
}

export default TransactionHistory;
