import credenceLogoLarge from "../../assets/svgs/credenceLogoLarge.svg";
import Input from "../../Components/Input/input";
import Button from "../../Components/Button/button";
import PhoneInput from "react-phone-input-2";
import { useEffect, useReducer } from "react";
import Checkbox from "../../Components/Checkbox/checkBox";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import toast from "react-hot-toast";
import axios from "axios";
import {
  INITIAL_WAITLIST_INPUT_STATE,
  WAITLIST_INPUT_Reducer,
} from "../../Hooks/useReducer/useWaitListReducer";

import "react-phone-input-2/lib/style.css";
import "./waitList.css";

const WaitList = () => {
  const [checkBoxError, setCheckBoxError] = useState(false);
  const [userHaveSubmitted, setUserHaveSubmitted] = useState(false);
  const navigate = useNavigate();

  const [state, dispatch] = useReducer(
    WAITLIST_INPUT_Reducer,
    INITIAL_WAITLIST_INPUT_STATE
  );

  function handleCheckbox(event, value) {
    dispatch({
      type: "IDENTITY",
      payload: { checked: event.target.checked, value },
    });
    setCheckBoxError(false);
  }

  function handleValidation(event) {
    event.preventDefault();

    if (state.phoneNumber.slice(3).length < 10) {
      toast.error("Phone number should not be less than 10 digits", {
        style: {
          border: "1px solid #232127",
          padding: "16px",
          color: "#fff",
          backgroundColor: "#222327",
        },
      });
      return;
    }

    // checkbox validations
    const { Manager, Tenant, PropertyOwner } = state.identity;
    if (!Manager && !Tenant && !PropertyOwner) {
      setCheckBoxError(true);
      toast.error("Please select an identity", {
        style: {
          border: "1px solid #232127",
          padding: "16px",
          color: "#fff",
          backgroundColor: "#222327",
        },
      });
      return;
    } else {
      setCheckBoxError(false);
    }

    axios
      .post(event.target.action, new FormData(event.target), {
        headers: {
          Accept: "application/json, text/plain, /",
          "Content-Type": "multipart/form-data",
        },
        timeout: 2000,
        timeoutErrorMessage: "Request TimedOut",
      })
      .catch((error) => {
        if (error.message === "Request TimedOut") {
          toast.error("Request TimedOut", {
            style: {
              border: "1px solid #232127",
              padding: "16px",
              color: "#fff",
              backgroundColor: "#222327",
            },
          });
        } else {
          console.warn(
            "Google policy: We could not retrieve a status codes due to cors policy"
          );
          navigate("./notification");
          localStorage.setItem("submitted", true);
        }
      });
  }

  useEffect(() => {
    let haveUserSubmitted = localStorage.getItem("submitted");
    setUserHaveSubmitted(haveUserSubmitted);
  }, []);

  return (
    <div className="bg-cover bg-center h-[100vh] bg-waitlist-bg overflow-auto">
      <Link to={"/"}>
        <img
          src={credenceLogoLarge}
          className="sm:w-[160px] w-[200px] cursor-pointer"
          alt="Large credence Logo"
        />
      </Link>

      {/* form */}
      <form
        id="hidden_iframe"
        autoComplete="off"
        onSubmit={handleValidation}
        action="https://docs.google.com/forms/u/0/d/e/1FAIpQLSfbbrQT7lGQEFjylDlQhSYzXgyQtURdV5b87qDj31xP4zN3BA/formResponse?pli=1"
        className="text-white flex justify-center items-center flex-col h-[90%] w-[100%] sm:w-[100%] sm:right-[5px] overflow-auto sm:h-[90%] relative pl-[24px] pr-[calc(24px-11px)] rounded text-center"
      >
        <iframe
          name="hidden_iframe"
          id="hidden_iframe"
          className="hidden"
        ></iframe>
        <div className="space-y-3">
          <p className="gradiant-text font-bold text-[40px] sm:text-[6vw]">
            Coming soon Join the waitlist
          </p>
          <p className="text-[20px] sm:text-[14px] bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 via-pink-400 to-blue-600">
            Give us your details and we will notify you when it`s ready.
          </p>
        </div>

        <div className="pt-10 w-[500px] sm:w-[100%]">
          {/* first three input container (first layer)*/}
          <div className="flex sm:block gap-2 justify-between pb-3">
            <div className="relative">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                fill="currentColor"
                className="absolute bottom-[16px] sm:bottom-[28px] left-[15px]"
                viewBox="0 0 16 16"
              >
                <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10c-2.29 0-3.516.68-4.168 1.332-.678.678-.83 1.418-.832 1.664z" />
              </svg>
              <Input
                handleChange={(event) => {
                  dispatch({
                    type: "FIRSTNAME",
                    payload: event.target.value.trim().toLowerCase(),
                  });
                }}
                value={state.firstName}
                input_placeHolder={"First Name"}
                input_name={"entry.181442801"}
                input_type={"text"}
                className={
                  "pl-[42px] pr-0 w-[100%] focus:border-[grey] border-[1px] border-[#232127] py-3 focus:outline-none sm:mb-3 rounded bg-[#08060e]"
                }
              />
            </div>

            <div className="relative">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                fill="currentColor"
                className="absolute bottom-[16px] sm:bottom-[28px] left-[15px]"
                viewBox="0 0 16 16"
              >
                <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10c-2.29 0-3.516.68-4.168 1.332-.678.678-.83 1.418-.832 1.664z" />
              </svg>
              <Input
                handleChange={(event) => {
                  dispatch({
                    type: "LASTNAME",
                    payload: event.target.value.trim().toLowerCase(),
                  });
                }}
                value={state.lastName}
                input_placeHolder={"Last Name"}
                input_name={"entry.1976004365"}
                input_type={"text"}
                className={
                  "pl-[42px] pr-0 w-[100%] focus:border-[grey] border-[1px] border-[#232127] py-3 focus:outline-none sm:mb-3 rounded bg-[#08060e]"
                }
              />
            </div>

            <div className="relative">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="currentColor"
                className="absolute bottom-[17px] left-[15px]"
                viewBox="0 0 16 16"
              >
                <path d="M2 2a2 2 0 0 0-2 2v8.01A2 2 0 0 0 2 14h5.5a.5.5 0 0 0 0-1H2a1 1 0 0 1-.966-.741l5.64-3.471L8 9.583l7-4.2V8.5a.5.5 0 0 0 1 0V4a2 2 0 0 0-2-2zm3.708 6.208L1 11.105V5.383zM1 4.217V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v.217l-7 4.2z" />
                <path d="M14.247 14.269c1.01 0 1.587-.857 1.587-2.025v-.21C15.834 10.43 14.64 9 12.52 9h-.035C10.42 9 9 10.36 9 12.432v.214C9 14.82 10.438 16 12.358 16h.044c.594 0 1.018-.074 1.237-.175v-.73c-.245.11-.673.18-1.18.18h-.044c-1.334 0-2.571-.788-2.571-2.655v-.157c0-1.657 1.058-2.724 2.64-2.724h.04c1.535 0 2.484 1.05 2.484 2.326v.118c0 .975-.324 1.39-.639 1.39-.232 0-.41-.148-.41-.42v-2.19h-.906v.569h-.03c-.084-.298-.368-.63-.954-.63-.778 0-1.259.555-1.259 1.4v.528c0 .892.49 1.434 1.26 1.434.471 0 .896-.227 1.014-.643h.043c.118.42.617.648 1.12.648Zm-2.453-1.588v-.227c0-.546.227-.791.573-.791.297 0 .572.192.572.708v.367c0 .573-.253.744-.564.744-.354 0-.581-.215-.581-.8Z" />
              </svg>

              <Input
                handleChange={(event) => {
                  dispatch({
                    type: "EMAIL",
                    payload: event.target.value.trim().toLowerCase(),
                  });
                }}
                value={state.email}
                input_placeHolder={"Email"}
                input_type={"Email"}
                input_name={"entry.499384294"}
                className={
                  "pl-[42px] focus:border-[grey] pr-0 w-[100%] border-[1px] border-[#232127] focus:outline-none py-3 rounded bg-[#08060e]"
                }
              />
            </div>
          </div>

          {/* ------------------------------------------------------ */}
          {/* phone number input container (second layer)*/}
          <div className="sm:block sm:pb-[12px] pb-3">
            <PhoneInput
              onChange={(event) => {
                dispatch({
                  type: "PHONENUMBER",
                  payload: event,
                });
              }}
              country={"ng"}
              buttonStyle={{
                textAlign: "left",
                backgroundColor: "#232127",
                transition: "ease-in",
                border: "1px solid #232127",
              }}
              dropdownStyle={{
                backgroundColor: "white",
                color: "black",
              }}
              inputStyle={{
                color: "white",
                backgroundColor: "#08060e",
                width: "100%",
                padding: "20px 45px 20px 45px",
              }}
              inputProps={{
                name: "entry.1948261126",
                required: true,
              }}
              enableAreaCodes={false}
            />
          </div>

          <div className="px-3 py-[10px] rounded border-[1px] border-[#232127]">
            <p
              className={`border-b mb-2 ${
                checkBoxError ? "text-red-600" : "text-white"
              } border-[#232127] pb-2`}
            >
              {checkBoxError ? "Please select an identity" : "Select Identity"}
            </p>
            <div className="flex justify-between">
              <Checkbox
                handleChange={(event) => {
                  handleCheckbox(event, "Manager");
                }}
                name={"entry.1277324943"}
                label="Manager"
                id={"Manager"}
                value={"Manager"}
                className={
                  "p-2 border border-[#232127] cursor-pointer rounded sm:text-[14px] sm:grid flex gap-2"
                }
              />
              <Checkbox
                handleChange={(event) => {
                  handleCheckbox(event, "Tenant");
                }}
                label="Tenant"
                name={"entry.1277324943"}
                id={"Tenant"}
                value={"Tenant"}
                className={
                  "p-2 border border-[#232127] cursor-pointer rounded sm:grid sm:text-[14px] flex gap-2"
                }
              />
              <Checkbox
                handleChange={(event) => {
                  handleCheckbox(event, "PropertyOwner");
                }}
                label="Property owner"
                name={"entry.1277324943"}
                id={"Property owner"}
                value={"Property owner"}
                className={
                  "p-2 border border-[#232127] cursor-pointer rounded sm:text-[14px] sm:grid flex gap-2"
                }
              />
            </div>
          </div>

          {/* ------------------------------------- */}
          <Button
            is_ButtonDisabled={userHaveSubmitted && true}
            text={`${
              userHaveSubmitted
                ? "You have already joined the waitlist!💐"
                : "Join the waitlist!"
            }`}
            className={`bg-[#151319] w-full mt-5 px-5 py-3 rounded flex justify-center items-center active:bg-[#232127] ${
              userHaveSubmitted && "cursor-not-allowed"
            }`}
            icon={
              !userHaveSubmitted && (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  fill="currentColor"
                  className="relative left-[6%]"
                  viewBox="0 0 16 16"
                >
                  <path
                    fillRule="evenodd"
                    d="M4 8a.5.5 0 0 1 .5-.5h5.793L8.146 5.354a.5.5 0 1 1 .708-.708l3 3a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708-.708L10.293 8.5H4.5A.5.5 0 0 1 4 8"
                  />
                </svg>
              )
            }
          />
        </div>
      </form>
    </div>
  );
};

export default WaitList;
