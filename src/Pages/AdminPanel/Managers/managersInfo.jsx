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

  const form2 = useForm();

  const {
    register: register2,
    handleSubmit: handleRejection,
    formState: formState2,
  } = form2;

  const { propertyOwner } = useSelector((state) => state.AuthSlice);
  const navigate = useNavigate();

  //get list of properties and set propertyId for a particular property and propertyOwner.
  const location = useLocation();
  const propertyOwnerProperties = location?.state?.property;
  const [allPropertyId, setAllPropertyId] = useState();
  const propertyId = allPropertyId && allPropertyId[0];
  const propertyOwnerUserId = allPropertyId && allPropertyId[1];

  // sending rejection message..
  const [rejetionReason, setRejectionReason] = useState();
  const [rejectionMessage, setRejectionMessage] = useState();

  // function for sending rejection message
  function sendRejectionMessage() {
    console.log(rejectionMessage, rejetionReason);
  }

  return (
    <div className="bg-white shadow-lg relative pt-0 pb-3 space-y-7 rounded-md m-auto md:w-[80vw] lg:w-[900px] w-[95vw]">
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
          className={"text-left absolute right-4 top-4 p-1 bg-black text-white"}
        />
      </Link>
      <div className="flex justify-center shadow-md bg-[#F1F1F1] rounded-lg rounded-br-2xl rounded-bl-none py-10 flex-col text-center gap-4 space-x-4 items-center">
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

      <div className="p-[20px]">
        <div className="mt-4 text-left">
          <div className="flex gap-4"></div>

          <div className={"space-y-2 w-[100%]"}>
            <p className="pb-2 font-bold">Confirm proof of authority</p>

            <div className="flex gap-2 pb-2 overflow-auto">
              {propertyOwnerProperties?.map((propertyData, index) => {
                const proofOfAuthority = propertyData?.proofOfAuthority;

                if (proofOfAuthority && proofOfAuthority.length > 0) {
                  return propertyData?.proofOfAuthority.map((images) => {
                    return (
                      <img
                        key={index}
                        src={images}
                        className="w-60 h-60 rounded-lg object-cover"
                        alt="propertyImage"
                      />
                    );
                  });
                } else {
                  return (
                    <div
                      className="border text-center border-dashed p-9 w-full border-gray-600"
                      key={index}
                    >
                      No proof of authority has been uploaded
                    </div>
                  );
                }
              })}
              {console.log(propertyOwnerProperties)}
            </div>
          </div>

          <Button
            onClick={""}
            className="bg-green-600 mt-3 block py-[10px] h-[64] sm:w-[100%] sm:text-[14px] text-[white] w-[100%] rounded-md"
            text={"Verify manager"}
          />
        </div>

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
    </div>
  );
}

export default PropertyOwnersInfo;
