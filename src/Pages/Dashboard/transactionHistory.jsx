import Button from "../../Components/Button/button";
import filterIcon from "../../assets/svgs/svgIcons/DashboardIcons/filterIcon.svg";

function TransactionHistory() {
  return (
    <div className="bg-white rounded-xl h-[calc(100%-246px)] p-5 space-y-5">
      <div className="flex justify-between items-end">
        <h1 className="font-bold sm500:text-[4.5vw] text-[20px] pt-3">
          Transaction History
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

      <div className="flex justify-between border-b-2 pb-3">
        <div className="flex w-[195px] justify-between font-semibold text-[14px]">
          <p>Payment ID</p>
          <p>Description</p>
        </div>
        <div className="flex w-[45%] justify-between font-semibold text-[14px]">
          <p>Amount</p>
          <p>Date</p>
          <p>Action</p>
        </div>
      </div>
    </div>
  );
}

export default TransactionHistory;
