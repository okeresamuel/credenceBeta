import Button from "../../Components/Button/button";
import estateBillIcon from "../../assets/svgs/svgIcons/DashboardIcons/estateBillIcon.svg";
import serviceChargeIcon from "../../assets/svgs/svgIcons/DashboardIcons/serviceChargeIcon.svg";
import utilityBillIcon from "../../assets/svgs/svgIcons/DashboardIcons/utilityBillIcon.svg";
import rentIcon from "../../assets/svgs/svgIcons/DashboardIcons/rentIcon.svg";
import Modal from "../../Components/Modal/modal";
import { Months } from "./Mockdata/months";
import { useEffect, useState } from "react";
import filterIcon from "../../assets/svgs/svgIcons/DashboardIcons/filterIcon.svg";
import { useSelector } from "react-redux";
import { usePayBillMutation } from "../../Features/AuthSlice/userApi";
import { useLocation } from "react-router-dom";
import { Bills } from "./Mockdata/bill";
import toast from "react-hot-toast";

function UpcomingPayments() {
  const { userDetails } = useSelector((state) => state.AuthSlice);
  const [openPaymentModal, setOpenPaymentModal] = useState(false);
  const [incrementBillPrice, setIncrementBillPrice] = useState(0);

  const [checkboxSelectedValue, setCheckboxSelectedValue] = useState([]);
  const apending_Bill = useLocation()?.state;
  const [categorizedBills, setCategorizedBills] = useState(apending_Bill);
  const [billDetails, setBillDetails] = useState(
    categorizedBills &&
      `${categorizedBills[0].billName}|${categorizedBills[0].frequency}|${categorizedBills[0].amount}|${categorizedBills[0].category}|${categorizedBills[0]._id}`
  );
  const billDetailsSplit = billDetails?.split("|");

  const [
    payBill,
    {
      data: payBillData,
      isError: payBillIsError,
      error: payBillerror,
      isLoading: payBillLoading,
    },
  ] = usePayBillMutation();

  //submit bill
  function handleSubmitBill(billPrice) {
    if (billDetailsSplit && billDetailsSplit[1] === "One-time") {
      console.log({
        billID: billDetailsSplit[4],
        billPrice: parseInt(billPrice),
      });
    } else {
      console.log({
        calender: checkboxSelectedValue,
        billID: billDetailsSplit[4],
        billPrice: parseInt(billPrice),
      });
    }
  }

  // navigate to paystack
  useEffect(() => {
    if (payBillData && payBillData?.data?.payment?.authorization_url) {
      window.location.replace(payBillData?.data?.payment?.authorization_url);
    }
  }, [payBillData]);

  // opend modal if A bill detail exist
  useEffect(() => {
    categorizedBills && setOpenPaymentModal(true);
  }, [categorizedBills]);

  // add commas to numbers
  function numberWithCommas(x) {
    return x?.toString()?.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  // handle checkbox change
  const handleCheckboxChange = (event, index) => {
    const value = event.target.value;
    const checked = event.target.checked;

    if (event.target.checked === true) {
      event.target.checked === true;
      setCheckboxSelectedValue([...checkboxSelectedValue, { value, checked }]);
      checkboxSelectedValue.map((item) => {
        if (item.value === value) {
          setCheckboxSelectedValue([{ ...item, checked: checked }]);
        }
      });
      setIncrementBillPrice((prev) => (prev += 1));
    } else {
      let item = checkboxSelectedValue.filter((item) => {
        if (item.value !== value) {
          return item;
        }
      });
      setCheckboxSelectedValue(item);
      setIncrementBillPrice((prev) => (prev -= 1));
    }
  };

  // switch label for calender based on bill frequency
  function switchCalenderLabel(data) {
    if (billDetailsSplit && billDetailsSplit[1] === "Monthly") {
      return data?.month;
    }
    if (billDetailsSplit && billDetailsSplit[1] === "Anually") {
      return data?.Year;
    }
  }

  // filter pending bills based on categories
  function categorizeBills(Bills, category) {
    const categorizedBill = Bills?.filter(
      (pendingBills) => pendingBills.category === category
    );
    if (categorizedBill?.length) {
      setOpenPaymentModal(true);
      setCategorizedBills(categorizedBill);
      setBillDetails(
        `${categorizedBill[0].billName}|${categorizedBill[0].frequency}|${categorizedBill[0].amount}|${categorizedBill[0].category}|${categorizedBill[0]._id}`
      );
    } else {
      toast("No bill found");
    }
  }

  function i() {
    if (checkboxSelectedValue.length === 0) {
      return 0;
    } else if (checkboxSelectedValue.length === 1) {
      return billDetailsSplit && billDetailsSplit[2];
    } else if (billDetailsSplit && billDetailsSplit[1] === "One-time") {
      return billDetailsSplit && billDetailsSplit[2];
    } else {
      return billDetailsSplit && billDetailsSplit[2] * incrementBillPrice;
    }
  }

  return (
    <>
      <div className="bg-white rounded-lg p-[15px] overflow-y-auto space-y-5">
        <h1 className="font-bold sm500:text-[4.5vw] text-[20px] sticky left-0">
          Payment Type
        </h1>

        <div className="grid grid-cols-4 gap-2 justify-center items-center">
          <Button
            onClick={() => {
              {
                Bills && categorizeBills(Bills, "Estate Bills");
              }
            }}
            text={`Estate Bills`}
            className={
              "border w-[70px] m-auto h-[65px] rounded-xl bg-[#FFF6F9] text-center text-xs border-[#DB004F]"
            }
            icon={<img className="m-auto w-5 mb-1" src={estateBillIcon} />}
          />
          <Button
            onClick={() => {
              {
                Bills && categorizeBills(Bills, "Service Charges");
              }
            }}
            text={"Service Charges"}
            className={
              "border w-[68px] m-auto h-[65px] rounded-xl bg-[#FFFEF6] text-xs border-[#BE9400]"
            }
            icon={<img className="m-auto w-5 mb-1" src={serviceChargeIcon} />}
          />
          <Button
            onClick={() => {
              {
                Bills && categorizeBills(Bills, "Utility Bills");
              }
            }}
            text={"Utility Bills"}
            className={
              "border w-[68px] m-auto h-[65px] rounded-xl bg-[#F6FFF6] text-xs border-[#009A0F]"
            }
            icon={<img className="m-auto w-5 mb-1" src={utilityBillIcon} />}
          />
          <Button
            onClick={() => {
              {
                Bills && categorizeBills(Bills, "Rent");
              }
            }}
            text={"Rent"}
            className={
              "border w-[68px] m-auto h-[65px] rounded-xl bg-[#F7F6FF] text-xs border-[#0009DB]"
            }
            icon={<img className="m-auto mb-1" src={rentIcon} />}
          />
        </div>
      </div>

      <div className="bg-white rounded-xl h-[calc(100%-246px)] overflow-y-auto">
        <div className="space-y-4 border-b">
          <div className="flex justify-between pt-[15px] px-[15px] items-end">
            <h1 className="font-bold sm500:text-[4.5vw] text-[20px] pt-2">
              Upcoming Payments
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

        <p className="text-center pb-3 m-4 mt-5">Currently Unavailable!</p>
      </div>

      {/* modal for monthly bills */}
      <div className="hidden">
        <Modal isOpened={openPaymentModal} toggleModel={setOpenPaymentModal}>
          <div className="text-left space-y-6 px-2">
            <h1 className="text-left font-bold text-[30px]">
              {billDetailsSplit && billDetailsSplit[3]}
            </h1>
            {userDetails?.property?.map((property, index) => (
              <p key={index} className="bg-[#C4C4C4] px-4 py-2 rounded">
                {property.propertyName}
              </p>
            ))}

            <select
              className="border p-2 rounded-md w-[100%]"
              onChange={(e) => {
                setBillDetails(e.target.value);
              }}
            >
              {categorizedBills &&
                categorizedBills?.map((bill, index) => {
                  return (
                    <option
                      key={index}
                      value={`${bill.billName}|${bill.frequency}|${bill.amount}|${bill.category}|${bill._id}`}
                    >
                      {`${bill.billName}`}
                    </option>
                  );
                })}
            </select>

            <p>
              Frequency &#8358;
              {numberWithCommas(billDetailsSplit && billDetailsSplit[2])}{" "}
              {billDetailsSplit && billDetailsSplit[1]}
            </p>
            <div
              className={`${
                billDetailsSplit && billDetailsSplit[1] === "One-time"
                  ? "hidden"
                  : "visible space-y-[10px]"
              }`}
            >
              <div>
                <p className="text-[14px]">Multiple selection is allowed</p>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {Months?.map((data) => {
                  return (
                    <div key={data.id} className="flex gap-2">
                      <input
                        id={data.id}
                        type="checkbox"
                        checked={checkboxSelectedValue.find((checkbox) => {
                          if (
                            checkbox.value === data.month ||
                            checkbox.value === data.Year
                          ) {
                            return checkbox.checked;
                          } else {
                            return;
                          }
                        })}Jj
                        value={switchCalenderLabel(data)}
                        onChange={handleCheckboxChange}
                      />
                      <label htmlFor={data.id}>
                        {switchCalenderLabel(data)}
                      </label>
                    </div>
                  );
                })}
              </div>
            </div>

            <p className="bg-[#C4C4C4] px-4 py-2 rounded">
              &#8358;
              {numberWithCommas(
                billDetailsSplit && billDetailsSplit[1] === "One-time"
                  ? billDetailsSplit && billDetailsSplit[2]
                  : i()
              )}
            </p>
            <Button
              onClick={() => {
                handleSubmitBill(i());
              }}
              text={"Pay"}
              className={
                "bg-black rounded-full text-white border w-[100%] h-[50px] relative"
              }
            />
          </div>
        </Modal>
      </div>

      {payBillLoading || payBillData ? (
        <Modal isOpened={true}>
          <div className="text-center">
            <p className="loading_Animation_signUp_page">
              Processing your request...
            </p>
          </div>
        </Modal>
      ) : (
        ""
      )}
    </>
  );
}

export default UpcomingPayments;
