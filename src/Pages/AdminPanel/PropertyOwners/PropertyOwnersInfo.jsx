import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import Button from "../../../Components/Button/button";
import { useForm } from "react-hook-form";
import {
  useGetBanksQuery,
  useConfirmBankMutation,
} from "../../../Features/AuthSlice/userApi";
import Model from "../../../Components/Modal/modal";

function PropertyOwnersInfo() {
  const { propertyOwner } = useSelector((state) => state.AuthSlice);

  //verifying account number.
  const [bankCode, setBankCode] = useState();
  const [accountNumber, setAccountNumber] = useState();
  const [bankAccountName, setBankAccountName] = useState();

  // sending rejection message..
  const [rejetionReason, setRejectionReason] = useState();
  const [rejectionMessage, setRejectionMessage] = useState();

  // models
  const [isVerificationModelOpen, setOpenVerificationModel] = useState(false);

  const form1 = useForm();
  const form2 = useForm();
  const {
    register: register1,
    handleSubmit: handleSubmit1,
    formState: formState1,
  } = form1;
  const {
    register: register2,
    handleSubmit: handleSubmit2,
    formState: formState2,
  } = form2;

  const {
    data,
    isError: errorGettingBank,
    isLoading: loadingBanks,
  } = useGetBanksQuery();
  const [
    confirmBankAccountNumber,
    {
      isError: errorConfirmingBank,
      data: dataConfirmingBank,
      isLoading: confirmingBank,
    },
  ] = useConfirmBankMutation();

  function verifyAccountNumber() {
    confirmBankAccountNumber({ accountNumber, bankCode });
  }

  function sendRejectionMessage() {
    console.log(rejectionMessage, rejetionReason);
  }

  useEffect(() => {
    if (dataConfirmingBank?.status === "success") {
      setOpenVerificationModel(true);
    }
    console.log(dataConfirmingBank, errorConfirmingBank);
  }, [dataConfirmingBank, errorConfirmingBank]);

  return (
    <div className="bg-white p-[15px] py-5 space-y-7 rounded-xl">
      <div className="flex space-x-4 items-center">
        <img
          src={propertyOwner?.profileImage}
          className="w-[120px] h-[120px] rounded-full"
          alt="profile image"
        />

        <div className="space-y-2">
          <p className="text-[20px] font-bold">
            {propertyOwner?.firstName} {propertyOwner?.lastName}
          </p>
          <p>{propertyOwner?.role}</p>
          <p>{propertyOwner?.phoneNumber}</p>
        </div>
      </div>
      <div className="space-y-2">
        <p>{propertyOwner?.role}</p>
        <p>Type: {propertyOwner?.propertyType}</p>
        <p>{propertyOwner?.email}</p>
        <p>
          Is role verified:{" "}
          {propertyOwner?.verifiedPropetyOwner === true ? "YES" : "NO"}
        </p>
        <p>
          Completed Profile:{" "}
          {propertyOwner?.completedProfile === true ? "YES" : "NO"}
        </p>
        <p>Email: {propertyOwner?.email}</p>
        <p>phoneNumber: {propertyOwner?.phoneNumber}</p>
      </div>
      <div className="mt-4 text-left">
        <p className="pb-2 font-bold">Property Documents</p>
        <div className="flex gap-2 pb-2 overflow-auto">
          <img
            className="w-80 h-80 rounded-lg object-cover"
            src="https://res.cloudinary.com/djdn776pf/image/upload/v1712668281/gy8qokakyzooflsqm6fd.png"
            alt=""
          />
          <img
            className="w-80 h-80 rounded-lg object-cover"
            src="https://res.cloudinary.com/djdn776pf/image/upload/v1712668281/gy8qokakyzooflsqm6fd.png"
            alt=""
          />
        </div>
      </div>

      <div className={"space-y-2 w-[100%]"}>
        <p className="pb-2 font-bold">Confirm Account Details</p>
        <div className="mb-2">
          <select
            id="small"
            name="bankType"
            {...register1("bankType", {
              required: {
                value: true,
                message: "Bank type is missing",
              },
              onChange: (event) => {
                setBankCode(event.target.value);
              },
            })}
            className={`${
              formState1.errors?.bankType?.message
                ? "border-[red] block w-full px-3 py-2 text-sm  border text-black rounded-lg bg-white outline-none dark:border-gray-600 dark:placeholder-gray-400  dark:focus:ring-blue-500 dark:focus:border-blue-500"
                : "border-gray-300 block w-full px-3 py-2 text-sm text-black border rounded-lg bg-white outline-none dark:border-gray-600 dark:placeholder-gray-400  dark:focus:ring-blue-500 dark:focus:border-blue-500"
            }`}
          >
            <option value={""}>
              {loadingBanks ? (
                <p className="loading_Animation_signUp_page  text-center text-base font-bold m-0 text-[white]">
                  Loading banks please wait...
                </p>
              ) : (
                "Select Bank"
              )}
            </option>
            {data?.data?.banks?.map((banks) => {
              return (
                <option key={banks.id} value={banks.code}>
                  {banks.name}
                </option>
              );
            })}
          </select>
          <p className="text-[red]">{formState1.errors?.bankType?.message}</p>
        </div>

        <div className="text-black">
          <input
            {...register1("bankAccountName", {
              required: {
                value: true,
                message: "Bank account name is missing.",
              },
              onChange: (event) => {
                setBankAccountName(event.target.value);
              },
            })}
            className={`${
              formState1.errors?.bankAccountName?.message
                ? "border-red-500 border block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                : "focus:border-blue-500 border block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
            }`}
            name="bankAccountName"
            type="text"
            placeholder="Bank account name"
          />
          <p className="text-[red] sm768:text-[red] mb-1">
            {formState1.errors?.bankAccountName?.message}
          </p>
        </div>

        <div className="pb-3 text-black">
          <input
            {...register1("NUBAN", {
              required: {
                value: true,
                message: "NUBAN is missing.",
              },
              onChange: (event) => {
                setAccountNumber(event.target.value);
              },
            })}
            className={`${
              formState1.errors?.NUBAN?.message
                ? "border-red-500 border block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                : "focus:border-blue-500 border block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
            }`}
            name="NUBAN"
            type="Number"
            placeholder="Nigeria Uniform Bank Account Number "
          />
          <p className="text-[red] sm768:text-[red] mb-1">
            {formState1.errors?.NUBAN?.message}
          </p>
        </div>

        <div className="w-[100%] text-center">
          {confirmingBank ? (
            <div className="bg-black p-3 rounded-md">
              <p className="loading_Animation_signUp_page  text-center text-base font-bold m-0 text-[white]">
                Verifying Please wait...
              </p>
            </div>
          ) : (
            <Button
              text={"Verify Nuban"}
              onClick={handleSubmit1(verifyAccountNumber)}
              className={
                "text-base bg-[black] m-0 sm:block w-[100%] text-white p-3 rounded-md"
              }
            />
          )}
        </div>
        <Button
          className="bg-green-600 block py-[10px] h-[64] sm:w-[100%] sm:text-[14px] text-[white] w-[100%] rounded-md"
          text={"Verify ownership"}
        />
      </div>

      <Model
        isOpened={isVerificationModelOpen}
        toggleModel={setOpenVerificationModel}
      >
        <p className="pb-2 font-bold mb-3">Do account details match?</p>
        <div className="space-y-7">
          <div className="space-y-3">
            <div className="text-left bg-red-200 p-3 border-dashed border-gray-600 border-2">
              <p className="pb-2 font-bold mb-1">USER</p>
              <p>Account name: {bankAccountName}</p>
              <p>Account number: {accountNumber}</p>
            </div>
            <div className="text-left bg-green-200 p-3 border-dashed border-gray-600 border-2">
              <p className="pb-2 font-bold mb-1">SYSTEM</p>
              <p>
                Account name: {dataConfirmingBank?.data?.account.account_name}
              </p>
              <p>
                Account number:{" "}
                {dataConfirmingBank?.data?.account.account_number}
              </p>
            </div>
          </div>
          <Button
            className="bg-black block py-[10px] h-[64] sm:w-[100%] sm:text-[14px] text-[white] w-[100%] rounded-md"
            text={"Yes close!"}
            onClick={() => {
              setOpenVerificationModel(false);
            }}
          />
        </div>
      </Model>

      <div className="pt-2 space-y-3">
        <div className="mb-2">
          <select
            id="small"
            name="subject"
            {...register2("subject", {
              required: {
                value: true,
                message: "Issue is missing",
              },
              onChange: (event) => {
                setRejectionReason(event.target.value);
              },
            })}
            className={`${
              formState2.errors?.subject?.message
                ? "border-[red] block w-full px-3 py-2 text-sm  border text-black rounded-lg bg-white outline-none dark:border-gray-600 dark:placeholder-gray-400  dark:focus:ring-blue-500 dark:focus:border-blue-500"
                : "border-gray-300 block w-full px-3 py-2 text-sm text-black border rounded-lg bg-white outline-none dark:border-gray-600 dark:placeholder-gray-400  dark:focus:ring-blue-500 dark:focus:border-blue-500"
            }`}
          >
            <option value={""}>An issue with:</option>
            <option value={"Bank Statement"}>Bank Statement</option>
            <option value={"Deed of Assignment"}>Deed of Assignment</option>
            <option value={"Survey Document"}>Survey Document</option>
            <option value={"Certificate of Occupancy CofO"}>
              Certificate of Occupancy CofO
            </option>
            <option value={"Invalid account number"}>
              Invalid account number
            </option>
            <option value={"Invalid account name"}>Invalid account name</option>
          </select>
          <p className="text-[red]">{formState2.errors?.subject?.message}</p>
        </div>

        <div className="text-black">
          <input
            {...register2("rejectionMessage", {
              required: {
                value: true,
                message: "Message is missing.",
              },
              onChange: (event) => {
                setRejectionMessage(event.target.value);
              },
            })}
            className={`${
              formState2.errors?.rejectionMessage?.message
                ? "border-red-500 border block w-full rounded-md px-3 py-2 pb-6 focus:outline-none appearance-none"
                : "focus:border-blue-500 border block w-full rounded-md px-3 py-2  pb-6 focus:outline-none appearance-none"
            }`}
            name="rejectionMessage"
            type="text"
            placeholder="Message"
          />
          <p className="text-[red] sm768:text-[red] mb-1">
            {formState2.errors?.rejectionMessage?.message}
          </p>
        </div>
        <Button
          className="bg-red-600 block py-[10px] h-[64] sm:w-[100%] sm:text-[14px] text-[white] w-[100%] rounded-md"
          text={"Reject ownership"}
          onClick={handleSubmit2(sendRejectionMessage)}
        />
      </div>
    </div>
  );
}

export default PropertyOwnersInfo;
