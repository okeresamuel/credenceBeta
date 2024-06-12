import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import Button from "../../../Components/Button/button";
import { useForm } from "react-hook-form";
import {
  useGetBanksQuery,
  useConfirmBankMutation,
  useAddAccountMutation,
} from "../../../Features/AuthSlice/userApi";
import Model from "../../../Components/Modal/modal";
import toast from "react-hot-toast";
import { Link, useLocation, useNavigate } from "react-router-dom";

function PropertyOwnersInfo() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const form1 = useForm();
  const form2 = useForm();
  const form3 = useForm();
  const form4 = useForm();
  const {
    register: register1,
    handleSubmit: handleBankNumberVerification,
    formState: formState1,
  } = form1;
  const {
    register: register2,
    handleSubmit: handleRejection,
    formState: formState2,
  } = form2;
  const {
    register: register3,
    handleSubmit: handlePropertyDetails,
    formState: formState3,
  } = form3;
  const {
    register: register4,
    handleSubmit: handleAddAccountNumber,
    formState: formState4,
  } = form4;

  const { propertyOwner } = useSelector((state) => state.AuthSlice);
  const navigate = useNavigate();

  //get list of properties and set propertyId for a particular property and propertyOwner.
  const location = useLocation();
  const propertyOwnerProperties = location?.state?.property;
  const [allPropertyId, setAllPropertyId] = useState();
  const propertyId = allPropertyId && allPropertyId[0];
  const propertyOwnerUserId = allPropertyId && allPropertyId[1];

  // get details for a property that was selected
  const [propertyDetails, setPropertyDetails] = useState({});
  const handleSelect = (event) => {
    let details = propertyOwnerProperties?.find(
      (property) => property._id === event.target.value
    );
    setPropertyDetails(details);
  };
  // send property details to next page
  const showPropertyDetailsPage = () => {
    navigate("/admin/propertyowner/info/propertydetails", {
      state: { propertyDetails },
    });
  };

  //verifying account number.
  const [bankCode, setBankCode] = useState();
  const [accountNumber, setAccountNumber] = useState();
  const [bankAccountName, setBankAccountName] = useState();

  // sending rejection message..
  const [rejetionReason, setRejectionReason] = useState();
  const [rejectionMessage, setRejectionMessage] = useState();

  // togging models
  const [isVerificationModelOpen, setOpenVerificationModel] = useState(false);
  const [
    addingAccountDetailsModelOpen_forPopertyOwners,
    setaddingAccountDetailsModelOpen_forPopertyOwners,
  ] = useState(false);
  const [
    selectPropertyModelOpen_forPopertyOwners,
    setSelectPropertyModelOpen_forPopertyOwners,
  ] = useState(false);

  const {
    data,
    isError: errorGettingBank,
    isLoading: loadingBanks,
  } = useGetBanksQuery();
  const [
    confirmBankAccountNumber,
    {
      isError: errorConfirmingBank,
      error: errorMessageConfirmingBank,
      data: dataConfirmingBank,
      isLoading: confirmingBank,
    },
  ] = useConfirmBankMutation();

  const [
    addAccount,
    {
      isError: errorAddingAccount,
      isLoading: addingAccount,
      data: dataAddingAccount,
    },
  ] = useAddAccountMutation();

  // Confirming user account details
  function systemAccountNumberVerification() {
    confirmBankAccountNumber({ accountNumber, bankCode });
  }
  useEffect(() => {
    // Success while confirming bank account number.
    if (dataConfirmingBank?.status === "success") {
      setOpenVerificationModel(true);
    }
    //  Error while confirming bank account number
    if (
      errorConfirmingBank &&
      errorMessageConfirmingBank?.data?.status === "error"
    ) {
      toast.error(errorMessageConfirmingBank.data.message);
    }
  }, [dataConfirmingBank, errorConfirmingBank]);

  // continue user account details
  function verifyAccountNumber() {
    const account_name = dataConfirmingBank?.data?.account.account_name;
    const account_number = dataConfirmingBank?.data?.account.account_number;
    const bank_id = dataConfirmingBank?.data?.account.bank_id;

    if (!account_name || !account_number || !bank_id) {
      toast.error("Please verify Nuban to proceed!");
    } else {
      setaddingAccountDetailsModelOpen_forPopertyOwners(true);
    }
  }

  // add the account number
  function addAccountNumber() {
    let bankDetailsWithpropertyOwnerId = {
      ...dataConfirmingBank?.data?.account,
      userId: propertyOwnerUserId,
    };
    addAccount({
      bankDetails: {
        ...bankDetailsWithpropertyOwnerId,
      },
      propertyId,
    });
  }

  useEffect(() => {
    // Success while adding bank account number.
    if (dataAddingAccount) {
      toast.success("Account number was added succesfully");
      console.log(dataAddingAccount);
    }

    // error while adding account
    if (errorAddingAccount) {
      toast.error("an error occord while adding account");
      console.log(errorAddingAccount);
    }
  }, [dataAddingAccount, errorAddingAccount]);

  // function for sending rejection message
  function sendRejectionMessage() {
    console.log(rejectionMessage, rejetionReason);
  }

  return (
    <div className="bg-white shadow-lg p-[20px] relative pt-0 pb-3 space-y-7 rounded-md m-auto md:w-[80vw] lg:w-[900px] w-[95vw]">
      <Link to={"/admin"}>
        <Button
          text={
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-7"
              fill="currentColor"
              viewBox="0 0 16 16"
            >
              <path d="M12 8a.5.5 0 0 1-.5.5H5.707l2.147 2.146a.5.5 0 0 1-.708.708l-3-3a.5.5 0 0 1 0-.708l3-3a.5.5 0 1 1 .708.708L5.707 7.5H11.5a.5.5 0 0 1 .5.5" />
            </svg>
          }
          className={"text-left absolute right-8 top-4 p-1 bg-black text-white"}
        />
      </Link>
      <div className="flex justify-center shadow-md bg-[#F1F1F1] rounded-lg py-10 flex-col text-center gap-4 space-x-4 items-center">
        <img
          src={propertyOwner?.profileImage}
          className="w-[120px] border h-[120px] rounded-full"
          alt="profile image"
        />

        <div className="space-y-2">
          <p className="text-[20px] font-bold">
            {propertyOwner?.firstName} {propertyOwner?.lastName}
          </p>
          <p>{propertyOwner?.role}</p>
          <p>{propertyOwner?.email}</p>
          <p>{propertyOwner?.phoneNumber}</p>
        </div>
      </div>

      <div className="mt-4 text-left">
        <p className="pb-2 font-bold">Property & Property Documents</p>
        <p className="text-[red] mb-2">
          {formState3?.errors?.propertyName?.message}
        </p>
        <div className="flex gap-4">
          <select
            id="small"
            name="propertyName"
            {...register3("propertyName", {
              required: {
                value: true,
                message: "Property name is missing",
              },
              onChange: (event) => {
                handleSelect(event);
              },
            })}
            className={`${
              formState3?.errors.propertyName?.message
                ? "border-[red] block w-full px-3 py-2 text-sm  border text-black rounded-lg bg-white outline-none dark:border-gray-600 dark:placeholder-gray-400  dark:focus:ring-blue-500 dark:focus:border-blue-500"
                : "border-gray-300 block w-full px-3 py-2 text-sm text-black border rounded-lg bg-white outline-none dark:border-gray-600 dark:placeholder-gray-400  dark:focus:ring-blue-500 dark:focus:border-blue-500"
            }`}
          >
            <option value={""}>{"Property name"}</option>
            {propertyOwnerProperties?.map((property) => {
              return (
                <option key={property._id} value={`${property._id}`}>
                  {property.propertyName}
                </option>
              );
            })}
          </select>
          <Button
            onClick={handlePropertyDetails(showPropertyDetailsPage)}
            text={"Details"}
            className="bg-black h-[inherit] text-white px-2 rounded-md"
          />
        </div>

        <div className="flex gap-2 pb-2 overflow-auto">
          {propertyOwner?.property.map((propertyData, index) => {
            return (
              <img
                key={index}
                src={propertyData.propertyImage}
                className="w-60 h-60 rounded-lg object-cover"
                alt="propertyImage"
              />
            );
          })}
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
            placeholder={`${propertyOwner?.role} Bank Account Name`}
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
            placeholder={`${propertyOwner?.role} Bank Account Number`}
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
              onClick={handleBankNumberVerification(
                systemAccountNumberVerification
              )}
              className={
                "text-base bg-[black] m-0 sm:block w-[100%] text-white p-3 rounded-md"
              }
            />
          )}
        </div>
        <Button
          onClick={verifyAccountNumber}
          className="bg-green-600 block py-[10px] h-[64] sm:w-[100%] sm:text-[14px] text-[white] w-[100%] rounded-md"
          text={"Verify ownership"}
        />
      </div>

      {/* Nuban verification modal */}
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

      {/* adding account details modal */}
      <Model
        isOpened={addingAccountDetailsModelOpen_forPopertyOwners}
        toggleModel={setaddingAccountDetailsModelOpen_forPopertyOwners}
      >
        <div className="space-y-5">
          <svg
            fill="none"
            viewBox="0 0 24 24"
            className="w-[60px] m-auto"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="m13 14h-2v-5h2zm0 4h-2v-2h2zm-12 3h22l-11-19z"
              fill="#393a37"
            ></path>
          </svg>
          <div className="flex">
            <p>
              You are about to add a bank account number for this property owner
              please verify you did the following.
            </p>
          </div>
          <li>
            Do account details provided by this property owner corresponds with
            our system!
          </li>

          <div className="space-y-2 mt-5">
            <Button
              onClick={() => {
                setaddingAccountDetailsModelOpen_forPopertyOwners(false);
              }}
              className={
                "bg-red-600 py-[10px] h-[64] rounded-md text-[white] w-full"
              }
              text={"No verify NUBAN"}
            />

            <Button
              onClick={() => {
                setaddingAccountDetailsModelOpen_forPopertyOwners(false);
                setSelectPropertyModelOpen_forPopertyOwners(true);
              }}
              className={
                "bg-black py-[10px] h-[64] rounded-md text-[white] w-full"
              }
              text={"Yes Proceed"}
            />
          </div>
        </div>
      </Model>

      {/* select property that account number will be added to (modal) */}
      <Model
        isOpened={selectPropertyModelOpen_forPopertyOwners}
        toggleModel={setSelectPropertyModelOpen_forPopertyOwners}
      >
        <div className="space-y-5">
          <label htmlFor="website-admin" className="block">
            <div>
              {!errors.property?.message && (
                <div className="space-y-3">
                  <p>{`Select one of ${propertyOwner?.firstName} ${propertyOwner?.lastName} property`}</p>
                  <div>
                    The <span className="font-bold">account number</span> will
                    be attached to the property you have selected.
                  </div>
                </div>
              )}
            </div>
          </label>

          <p className="text-[red] mb-2">
            {formState4?.errors?.property?.message}
          </p>
          <select
            id="small"
            name="property"
            {...register4("property", {
              required: {
                value: true,
                message: "Property name is missing",
              },
              onChange: (event) => {
                setAllPropertyId(event.target.value.split("|"));
              },
            })}
            className={`${
              formState4?.errors?.property?.message
                ? "border-[red] block w-full px-3 py-2 text-sm  border text-black rounded-lg bg-white outline-none dark:border-gray-600 dark:placeholder-gray-400  dark:focus:ring-blue-500 dark:focus:border-blue-500"
                : "border-gray-300 block w-full px-3 py-2 text-sm text-black border rounded-lg bg-white outline-none dark:border-gray-600 dark:placeholder-gray-400  dark:focus:ring-blue-500 dark:focus:border-blue-500"
            }`}
          >
            <option value={""}>{"Property name"}</option>
            {propertyOwnerProperties?.map((property) => {
              return (
                <option
                  key={property._id}
                  value={`${property._id}|${property.propertyOwner}`}
                >
                  {property.propertyName}
                </option>
              );
            })}
          </select>

          <div className="space-y-2 mt-5">
            {addingAccount ? (
              <div className="bg-black block text-white text-center rounded-md m-auto py-3">
                <p className="loading_Animation_signUp_page ">
                  Adding account...
                </p>
              </div>
            ) : (
              <Button
                onClick={handleAddAccountNumber(addAccountNumber)}
                className={
                  "bg-black py-[10px] h-[64] rounded-md text-[white] w-full"
                }
                text={"Add account number"}
              />
            )}
          </div>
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
            <option value={"Invalid account details"}>
              Invalid account details
            </option>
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
          onClick={handleRejection(sendRejectionMessage)}
        />
      </div>
    </div>
  );
}

export default PropertyOwnersInfo;
