import Button from "../../Components/Button/button";
import estateBillIcon from "../../assets/svgs/svgIcons/DashboardIcons/estateBillIcon.svg";
import serviceChargeIcon from "../../assets/svgs/svgIcons/DashboardIcons/serviceChargeIcon.svg";
import utilityBillIcon from "../../assets/svgs/svgIcons/DashboardIcons/utilityBillIcon.svg";
import rentIcon from "../../assets/svgs/svgIcons/DashboardIcons/rentIcon.svg";
import Modal from "../../Components/Modal/modal";
import { Months } from "./Mockdata/months";
import { useState } from "react";
import filterIcon from "../../assets/svgs/svgIcons/DashboardIcons/filterIcon.svg";


function UpcomingPayments() {
  const [openPaymentModal, setOpenPaymentModal] = useState(false);
  return (
    <>
      <div className="bg-white rounded-lg p-[15px] overflow-y-auto space-y-5">
        <h1 className="font-bold sm500:text-[4.5vw] text-[20px] sticky left-0">
          Payment Type
        </h1>

        <div className="grid grid-cols-4 gap-1 justify-center items-center">
          <Button
            onClick={() => {
              setOpenPaymentModal(true);
            }}
            text={"Estate Bills"}
            className={
              "border w-[68px] m-auto h-[65px] rounded-xl bg-[#FFF6F9] text-center text-xs border-[#DB004F]"
            }
            icon={<img className="m-auto w-5 mb-1" src={estateBillIcon} />}
          />
          <Button
            text={"Service Charges"}
            className={
              "border w-[68px] m-auto h-[65px] rounded-xl bg-[#FFFEF6] text-xs border-[#BE9400]"
            }
            icon={<img className="m-auto w-5 mb-1" src={serviceChargeIcon} />}
          />
          <Button
            text={"Utility Bills"}
            className={
              "border w-[68px] m-auto h-[65px] rounded-xl bg-[#F6FFF6] text-xs border-[#009A0F]"
            }
            icon={<img className="m-auto w-5 mb-1" src={utilityBillIcon} />}
          />
          <Button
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

        <div className="flex space-x-5 mt-0 items-center p-4 border-b">
          <div>
            <img className="w-[30px]" src={estateBillIcon} alt="logo" />
          </div>
          <div className="space-y-2 text-sm">
            <p className="font-bold">Estate Bill</p>
            <p>Diamond Estate phase 3 dues</p>
            <div className="flex space-x-3">
              <p>N80,000</p>
              <p>Due Date: 08 Mar 2024</p>
            </div>
          </div>
        </div>

        <div className="flex space-x-5 items-center p-4 border-b">
          <div>
            <img className="w-[30px]" src={serviceChargeIcon} alt="logo" />
          </div>
          <div className="space-y-2 text-sm">
            <p className="font-bold">Service Charge</p>
            <p>Apartment service charge</p>
            <div className="flex space-x-3">
              <p>N25,000</p>
              <p>Due Date: 08 Mar 2024</p>
            </div>
          </div>
        </div>

        <div className="flex space-x-5 items-center p-4 border-b">
          <div>
            <img className="w-[30px] h-[30px]" src={rentIcon} alt="logo" />
          </div>
          <div className="space-y-2 text-sm">
            <p className="font-bold">Rent</p>
            <p>Office rent for 2024</p>
            <div className="flex space-x-3">
              <p>N100,000</p>
              <p>Due Date: 08 Mar 2024</p>
            </div>
          </div>
        </div>
        {/* /// */}
      </div>

      {/* modal */}
      <Modal isOpened={openPaymentModal} toggleModel={setOpenPaymentModal}>
        <div className="text-left space-y-6 px-3">
          <h1 className="text-left font-bold text-[30px]">Estate Bill</h1>
          <p className="bg-[#C4C4C4] px-4 py-2 rounded">{"Diamond estate"}</p>

          <div className="space-y-4">
            <div className="space-y-[2px]">
              <p className="text-[18px]">Select Bill Month</p>
              <p className="text-[14px]">Multiple selection is allowed</p>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {Months.map((data) => {
                return (
                  <div key={data.id} className="flex gap-2">
                    <input
                      id={data.id}
                      type="checkbox"
                      value={data.month}
                      onChange={(event) => {
                        event.target.checked === true
                          ? console.log(event.target.value)
                          : null;
                      }}
                    />
                    <label htmlFor={data.id}>{data.month}</label>
                  </div>
                );
              })}
            </div>
          </div>

          <p className="bg-[#C4C4C4] px-4 py-2 rounded">{"25,000"}</p>
          <Button
            text={"Pay"}
            className={
              "bg-black rounded-full text-white border w-[100%] h-[50px] relative"
            }
          />
        </div>
      </Modal>
    </>
  );
}

export default UpcomingPayments;
