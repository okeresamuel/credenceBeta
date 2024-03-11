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

        <div className="flex space-x-3 mt-0 items-center p-4 border-b">
          <div>
            <img
              className="w-[40px]"
              src="data:image/png;base64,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"
              alt="logo"
            />
          </div>
          <div className="space-y-1 text-sm">
            <p className="font-bold">Estate Bill</p>
            <p>Diamond Estate phase 3 dues</p>
            <div className="flex space-x-3">
              <p>N80,000</p>
              <p>Due Date: 08 Mar 2024</p>
            </div>
          </div>
        </div>

        <div className="flex space-x-3 items-center p-4 border-b">
          <div>
            <img
              className="w-[40px]"
              src="data:image/png;base64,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"
              alt="logo"
            />
          </div>
          <div className="space-y-1 text-sm">
            <p className="font-bold">Service Charge</p>
            <p>Apartment service charge</p>
            <div className="flex space-x-3">
              <p>N25,000</p>
              <p>Due Date: 08 Mar 2024</p>
            </div>
          </div>
        </div>

        <div className="flex space-x-3 items-center p-4 border-b">
          <div>
            <img
              className="w-[40px]"
              src="data:image/png;base64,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"
              alt="logo"
            />
          </div>
          <div className="space-y-1 text-sm">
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
        <div className="text-left space-y-7 px-3">
          <h1 className="text-left font-bold text-[32px]">Estate Bill</h1>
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
              "bg-black rounded-full text-white border w-[100%] h-[50px]"
            }
          />
        </div>
      </Modal>
    </>
  );
}

export default UpcomingPayments;
