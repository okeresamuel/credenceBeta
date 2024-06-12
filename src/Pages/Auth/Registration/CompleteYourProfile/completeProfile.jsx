import credenceSignupImage from "../../../../assets/svgs/credenceSignupImage.svg";
import { Link, useParams } from "react-router-dom";
import { Controller, useForm } from "react-hook-form";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import "./completeProfile.css";
import { useEffect, useRef, useState } from "react";
import axios from "axios";
import usegoogleLoader from "../../../../Hooks/useGoogleApi/googleApi";
import { useCompleteProfileMutation } from "../../../../Features/AuthSlice/authApi";
import Modal from "../../../../Components/Modal/modal";
import Button from "../../../../Components/Button/button";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useGetAllPropertiesQuery } from "../../../../Features/AuthSlice/userApi";
import AppLoader2 from "../../../../Components/Loader/AppLoader2";

function Register() {
  const propertyNameRef = useRef();
  const addressRef = useRef();
  const scrollToButtomRef = useRef();

  // update states and local government when retrived from api
  const [state, setState] = useState([]);
  const [localGovArea, setLocalGovArea] = useState([]);
  // update state and local government input fields when typing
  const [localGovAreaInputField, updateLocalGovAreaInputField] = useState("");
  const [stateInputField, updateStateInputField] = useState("");
  // open suggestion box for state and local government
  const [openSuggestionsState, setOpenSuggestionsState] = useState(false);
  const [openSuggestionsLga, setOpenSuggestionsLga] = useState(false);
  const [loadingState, setLoadingState] = useState(false);

  const [propertyNameInputField, updatePropertyNameInputField] = useState("");
  // open suggestion box for property name
  const [openSuggestionsPropertyName, setOpenSuggestionsPropertyName] =
    useState(false);
  const loader = usegoogleLoader();
  const { email, propertyType, role } = useParams();
  const navigate = useNavigate();
  const controller = new AbortController();
  const [completeUserData, setCompleteUserData] = useState();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showLGAInputField, setShowLGAInputField] = useState(false);
  const [completeProfile, { isLoading, isError, data, error, isSuccess }] =
    useCompleteProfileMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
    setFocus,
    setValue,
    reset,
  } = useForm();

  function registerUser(userInfo) {
    let completeUserInfo = {
      ...userInfo,
      phoneNumber: `+${userInfo.phoneNumber}`,
    };
    setCompleteUserData(completeUserInfo);
    setIsModalOpen(!isModalOpen);
  }

  function proceedRegistration() {
    setIsModalOpen(!isModalOpen);
    let userRole = role.replace(" ", "");
    completeProfile({ completeUserData, userRole });
  }

  useEffect(() => {
    // check if profile Creation was successfull
    if (
      isSuccess &&
      data.status === "success" &&
      data.message === "OTP sent successfully"
    ) {
      navigate(`/otpconfirmation/${email}`);
      reset();
    }

    //check if Fetching is successfull
    if (
      isError &&
      error.status === "FETCH_ERROR" &&
      error.error === "TypeError: Failed to fetch"
    ) {
      toast.error(error.error);
    }
  }, [error, data]);

  //AUTO SEARCH Fields
  useEffect(() => {
    (async () => {
      const { Autocomplete } = await loader.importLibrary("places");
      let autocomplete1 = new Autocomplete(propertyNameRef?.current);
      let autocomplete2 = new Autocomplete(addressRef?.current);

      autocomplete1.addListener("place_changed", () => {
        const place = autocomplete1.getPlace();
        if (place.geometry === undefined) {
          return;
        }
        setValue("propertyName", `${place.formatted_address}`);
      });

      autocomplete2.addListener("place_changed", () => {
        const place = autocomplete2.getPlace();
        if (place.geometry === undefined) {
          return;
        }
        setValue("address", `${place.formatted_address}`);
      });
    })();
  }, []);

  // Fetch all properties on credence
  const {
    data: allProperties,
    isLoading: loadingAllProperties,
    error: errorLoadingProperties,
  } = useGetAllPropertiesQuery();

  //Fetch all states
  useEffect(() => {
    async function getStates() {
      try {
        setLoadingState(true);
        let result = await axios.get(import.meta.env.VITE_STATE_API_URL, {
          signal: controller.signal,
        });
        setState(result);
        setLoadingState(false);
      } catch (error) {
        console.log(
          "%c Fetch_Error: failed to retrive states",
          "background: red; color: white"
        );
      }
    }
    getStates();
  }, []);

  //Fetch all local-government when states arrived
  useEffect(() => {
    state?.data
      ?.filter((data) => {
        return data.name === stateInputField;
      })
      .map((result) => {
        setLocalGovArea(result.lgas);
      });
  }, [state, stateInputField]);

  function scrollToButtom() {
    scrollToButtomRef.current?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="h-[100vh] w-[100vw] flex flex-col relative text-[#20272c] justify-evenly items-center">
      {/* form */}
      <form
        autoComplete="off"
        className="flex w-[100vw] h-[100vh] overflow-x-hidden sm768:space-x-0 space-x-5 items-centers relative"
      >
        <img
          className="w-[50vw] sm768:fixed h-[inherit] sm768:w-[100vw] object-cover"
          src={credenceSignupImage}
          alt=""
        />

        <div className="w-[50vw] sm768:w-[95vw] overflow-x-hidden overflow-y-scroll sm768:overflow-y-auto sm768:rounded sm768:bg-[#000000a1] sm768:text-[white] p-5 pr-10 sm768:pr-5 sm768:top-1/2 sm768:left-1/2 sm768:transform sm768:-translate-x-1/2 sm768:-translate-y-1/2 relative">
          <div>
            <Link
              to={"/"}
              className="m-auto block text-center rounded-full cursor-pointer bg-[#f2f2f2] py-[16px] h-[64] text-[#000000] w-[180px]"
            >
              Return Home
            </Link>

            <h1 className="font-bold sm768:text-[6vw] text-[3vw] pb-6 pt-4">
              Complete your profile
            </h1>

            {/* email field */}
            <div className="pb-3">
              <div className="text-black flex">
                <span className="inline-flex items-center px-3 text-sm text-gray-900 bg-gray-200 border border-e-0 border-gray-300 rounded-s-md">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 16 16"
                  >
                    <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1zm13 2.383-4.708 2.825L15 11.105zm-.034 6.876-5.64-3.471L8 9.583l-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741M1 11.105l4.708-2.897L1 5.383z" />
                  </svg>
                </span>
                <input
                  defaultValue={email}
                  {...register("email", {
                    required: {
                      value: true,
                      message: "Email is missing",
                    },
                    pattern: {
                      value: /^\w+([-+.']\w+)*@\w+([-.]\w+)*\.\w+([-.]\w+)*$/,
                      message: "Invalid email format",
                    },
                  })}
                  className={`${
                    errors.email?.message
                      ? "border-[red] border block w-full  rounded-r-md  px-3 py-2 focus:outline-none appearance-none"
                      : "focus:border-blue-500 border-[#cacaca] border block w-full  rounded-r-md px-3 py-2 focus:outline-none appearance-none"
                  }`}
                  type="email"
                  placeholder="you@example.com"
                />
              </div>
              <p className="text-[red]">{errors.email?.message}</p>
            </div>

            {/* firstName field */}
            <div className="pb-3">
              <div className="text-black flex">
                <span className="inline-flex items-center px-3 text-sm text-gray-900 bg-gray-200 border border-e-0 border-gray-300 rounded-s-md">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 16 16"
                  >
                    <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10s-3.516.68-4.168 1.332c-.678.678-.83 1.418-.832 1.664z" />
                  </svg>
                </span>
                <input
                  {...register("firstName", {
                    required: {
                      value: true,
                      message: "First name is missing.",
                    },
                    maxLength: {
                      value: 15,
                      message:
                        "First name should not be more than 15 characters",
                    },
                    minLength: {
                      value: 6,
                      message:
                        "First name should not be less than  6 characters",
                    },
                    pattern: {
                      value: /^[A-Za-z0-9]*$/,
                      message:
                        "First name should contain only letters and numbers",
                    },
                  })}
                  className={`${
                    errors.firstName?.message
                      ? "border-[red] border block w-full rounded-r-md px-3 py-2 focus:outline-none appearance-none"
                      : "focus:border-blue-500 border border-[#cacaca] rounded-r-md block w-full px-3 py-2 focus:outline-none appearance-none"
                  }`}
                  name="firstName"
                  type="text"
                  placeholder="First Name"
                />
              </div>
              <p className="text-[red]">{errors.firstName?.message}</p>
            </div>

            {/* lastName field */}
            <div className="pb-3">
              <div className="text-black flex">
                <span className="inline-flex items-center px-3 text-sm text-gray-900 bg-gray-200 border border-e-0 border-gray-300 rounded-s-md">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 16 16"
                  >
                    <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10s-3.516.68-4.168 1.332c-.678.678-.83 1.418-.832 1.664z" />
                  </svg>
                </span>
                <input
                  {...register("lastName", {
                    required: {
                      value: true,
                      message: "Last name is missing.",
                    },
                    maxLength: {
                      value: 15,
                      message:
                        "Last name should not be more than 15 characters",
                    },
                    pattern: {
                      value: /^[A-Za-z0-9]*$/,
                      message:
                        "Last name should contain only letters and numbers",
                    },
                  })}
                  className={`${
                    errors.lastName?.message
                      ? "border-[red] border block w-full rounded-r-md  px-3 py-2 focus:outline-none appearance-none"
                      : "focus:border-blue-500 border border-[#cacaca] block w-full rounded-r-md  px-3 py-2 focus:outline-none appearance-none"
                  }`}
                  name="lastName"
                  type="text"
                  placeholder="Last Name"
                />
              </div>
              <p className="text-[red]">{errors.lastName?.message}</p>
            </div>

            {/* phone number field */}
            <div className="pb-3 text-black">
              <Controller
                control={control}
                name="phoneNumber"
                rules={{
                  required: {
                    value: true,
                    message: "Phone number is missing",
                  },
                }}
                render={({ field: { onChange, onBlur, value } }) => (
                  <PhoneInput
                    onChange={onChange}
                    onBlur={onBlur}
                    value={value}
                    country={"ng"}
                    buttonStyle={{
                      textAlign: "left",
                      backgroundColor: "rgb(229 231 235)",
                      transition: "ease-in",
                      borderRight: `${
                        errors?.phoneNumber?.message ? "1px solid red" : ""
                      }`,
                    }}
                    dropdownStyle={{
                      backgroundColor: "#fffeff",
                      color: "black",
                    }}
                    inputStyle={{
                      border: `${
                        errors?.phoneNumber?.message ? "1px solid red" : ""
                      }`,
                    }}
                  />
                )}
              />
              <p className="text-[red]">{errors?.phoneNumber?.message}</p>
            </div>

            {/*Conditional fields*/}
            <>
              <div className="pb-3">
                {/* Property name  field */}
                <div className="text-black relative flex">
                  <span className="inline-flex items-center px-3 text-sm text-gray-900 bg-gray-200 border border-e-0 border-gray-300 rounded-s-md">
                    {loadingAllProperties ? (
                      <AppLoader2 />
                    ) : (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-4 h-4"
                        fill="currentColor"
                        viewBox="0 0 16 16"
                      >
                        <path d="M12.5 16a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7m1.679-4.493-1.335 2.226a.75.75 0 0 1-1.174.144l-.774-.773a.5.5 0 0 1 .708-.708l.547.548 1.17-1.951a.5.5 0 1 1 .858.514" />
                        <path d="M2 1a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6.5a.5.5 0 0 1-1 0V1H3v14h3v-2.5a.5.5 0 0 1 .5-.5H8v4H3a1 1 0 0 1-1-1z" />
                        <path d="M4.5 2a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5zm3 0a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5zm3 0a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5zm-6 3a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5zm3 0a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5zm3 0a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5zm-6 3a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5zm3 0a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5z" />
                      </svg>
                    )}
                  </span>
                  <input
                    {...register("propertyName", {
                      required: {
                        value: true,
                        message: "Property name is missing",
                      },
                      onChange: (e) => {
                        updatePropertyNameInputField(e.target.value);
                        setOpenSuggestionsPropertyName(true);
                      },
                      onBlur: () => {
                        setOpenSuggestionsPropertyName(false);
                      },
                    })}
                    onFocus={() => {
                      setOpenSuggestionsPropertyName(true);
                    }}
                    value={propertyNameInputField}
                    className={`${
                      errors?.propertyName?.message
                        ? "border-[red] border block w-full rounded-r-md px-3 py-2 focus:outline-none appearance-none"
                        : "focus:border-blue-500 border-[#cacaca] border block w-full rounded-r-md px-3 py-2 focus:outline-none appearance-none"
                    }`}
                    type="search"
                    id="propertyName"
                    placeholder={`${
                      loadingAllProperties
                        ? "Loading Property Please wait..."
                        : `Type your ${propertyType} name`
                    }`}
                  />
                </div>
                <p className="text-[red]">{errors.propertyName?.message}</p>

                {/* displays all property names */}
                {openSuggestionsPropertyName && (
                  <div
                    className={`rounded z-20 absolute ${
                      !propertyNameInputField && "hidden"
                    } space-y-2 h-[200px] w-[300px] overflow-hidden overflow-y-scroll bg-white text-black`}
                  >
                    {allProperties?.data?.properties.filter((result) => {
                      return result?.propertyName
                        .toLowerCase()
                        .includes(propertyNameInputField?.toLowerCase());
                    }).length > 0 ? (
                      <>
                        {allProperties?.data?.properties
                          .filter((result) =>
                            result?.propertyName
                              .toLowerCase()
                              .includes(propertyNameInputField?.toLowerCase())
                          )
                          .map((result, index) => (
                            <p
                              onMouseDown={(e) => {
                                e.preventDefault();
                              }}
                              onClick={(e) => {
                                updatePropertyNameInputField(
                                  e.target.innerText
                                );
                                setValue("propertyName", e.target.innerText);
                                setValue("address", result?.address);
                                setValue("LGA", result?.LGA);
                                setValue(
                                  "nearestLandmark",
                                  result?.nearestLandmark
                                );
                                setValue("state", result?.state);
                                setOpenSuggestionsPropertyName(false);
                                setShowLGAInputField(true);
                              }}
                              className="cursor-pointer p-3 text-black hover:bg-gray-200"
                              key={index}
                            >{`${result?.propertyName}`}</p>
                          ))}
                      </>
                    ) : (
                      <p className="p-3">No matching results.</p>
                    )}
                  </div>
                )}
              </div>

              {/* Address field */}
              {propertyType !== "Estate" && (
                <div className="pb-3">
                  <div className="text-black flex">
                    <span className="inline-flex items-center px-3 text-sm text-gray-900 bg-gray-200 border border-e-0 border-gray-300 rounded-s-md">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-4 h-4"
                        fill="currentColor"
                        viewBox="0 0 16 16"
                      >
                        <path d="M8 1a3 3 0 1 0 0 6 3 3 0 0 0 0-6M4 4a4 4 0 1 1 4.5 3.969V13.5a.5.5 0 0 1-1 0V7.97A4 4 0 0 1 4 3.999zm2.493 8.574a.5.5 0 0 1-.411.575c-.712.118-1.28.295-1.655.493a1.3 1.3 0 0 0-.37.265.3.3 0 0 0-.057.09V14l.002.008.016.033a.6.6 0 0 0 .145.15c.165.13.435.27.813.395.751.25 1.82.414 3.024.414s2.273-.163 3.024-.414c.378-.126.648-.265.813-.395a.6.6 0 0 0 .146-.15l.015-.033L12 14v-.004a.3.3 0 0 0-.057-.09 1.3 1.3 0 0 0-.37-.264c-.376-.198-.943-.375-1.655-.493a.5.5 0 1 1 .164-.986c.77.127 1.452.328 1.957.594C12.5 13 13 13.4 13 14c0 .426-.26.752-.544.977-.29.228-.68.413-1.116.558-.878.293-2.059.465-3.34.465s-2.462-.172-3.34-.465c-.436-.145-.826-.33-1.116-.558C3.26 14.752 3 14.426 3 14c0-.599.5-1 .961-1.243.505-.266 1.187-.467 1.957-.594a.5.5 0 0 1 .575.411" />
                      </svg>
                    </span>
                    <Controller
                      control={control}
                      name="address"
                      rules={{
                        required: {
                          value: true,
                          message: "Address is missing",
                        },
                      }}
                      render={({ field: { onChange, onBlur, value, ref } }) => (
                        <input
                          value={value}
                          ref={addressRef}
                          onChange={onChange}
                          onBlur={onBlur}
                          className={`${
                            errors.address?.message
                              ? "border-[red] border block w-full rounded-r-md px-3 py-2 focus:outline-none appearance-none"
                              : "focus:border-blue-500 border border-[#cacaca] block w-full rounded-r-md px-3 py-2 focus:outline-none appearance-none"
                          }`}
                          placeholder={`Address`}
                        />
                      )}
                    />
                  </div>
                  <p className="text-[red]">{errors?.address?.message}</p>
                </div>
              )}

              {/* Nearest BusStop field */}
              <div className="pb-3">
                <div className="text-black flex">
                  <span className="inline-flex items-center px-3 text-sm text-gray-900 bg-gray-200 border border-e-0 border-gray-300 rounded-s-md">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-4 h-4"
                      fill="currentColor"
                      viewBox="0 0 16 16"
                    >
                      <path d="M5 11a1 1 0 1 1-2 0 1 1 0 0 1 2 0m8 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0m-6-1a1 1 0 1 0 0 2h2a1 1 0 1 0 0-2zm1-6c-1.876 0-3.426.109-4.552.226A.5.5 0 0 0 3 4.723v3.554a.5.5 0 0 0 .448.497C4.574 8.891 6.124 9 8 9s3.426-.109 4.552-.226A.5.5 0 0 0 13 8.277V4.723a.5.5 0 0 0-.448-.497A44 44 0 0 0 8 4m0-1c-1.837 0-3.353.107-4.448.22a.5.5 0 1 1-.104-.994A44 44 0 0 1 8 2c1.876 0 3.426.109 4.552.226a.5.5 0 1 1-.104.994A43 43 0 0 0 8 3" />
                      <path d="M15 8a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1V2.64c0-1.188-.845-2.232-2.064-2.372A44 44 0 0 0 8 0C5.9 0 4.208.136 3.064.268 1.845.408 1 1.452 1 2.64V4a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1v3.5c0 .818.393 1.544 1 2v2a.5.5 0 0 0 .5.5h2a.5.5 0 0 0 .5-.5V14h6v1.5a.5.5 0 0 0 .5.5h2a.5.5 0 0 0 .5-.5v-2c.607-.456 1-1.182 1-2zM8 1c2.056 0 3.71.134 4.822.261.676.078 1.178.66 1.178 1.379v8.86a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 11.5V2.64c0-.72.502-1.301 1.178-1.379A43 43 0 0 1 8 1" />
                    </svg>
                  </span>
                  <input
                    {...register("nearestLandmark", {
                      required: {
                        value: true,
                        message: "Nearest bus stop is missing",
                      },
                    })}
                    className={`${
                      errors.nearestLandmark?.message
                        ? "border-[red] border block w-full rounded-r-md px-3 py-2 focus:outline-none appearance-none"
                        : "focus:border-blue-500 border-[#cacaca] border block w-full rounded-r-md px-3 py-2 focus:outline-none appearance-none"
                    }`}
                    type="text"
                    placeholder="Nearest Bus stop/Landmark"
                  />
                </div>
                <p className="text-[red]">{errors.nearestLandmark?.message}</p>
              </div>
            </>

            {/* State field */}
            <div className="pb-3">
              <div className="text-black relative flex">
                <span className="inline-flex items-center px-3 text-sm text-gray-900 bg-gray-200 border border-e-0 border-gray-300 rounded-s-md">
                  {loadingState ? (
                    <AppLoader2 />
                  ) : (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-4 h-4"
                      fill="currentColor"
                      viewBox="0 0 16 16"
                    >
                      <path d="M14.778.085A.5.5 0 0 1 15 .5V8a.5.5 0 0 1-.314.464L14.5 8l.186.464-.003.001-.006.003-.023.009a12 12 0 0 1-.397.15c-.264.095-.631.223-1.047.35-.816.252-1.879.523-2.71.523-.847 0-1.548-.28-2.158-.525l-.028-.01C7.68 8.71 7.14 8.5 6.5 8.5c-.7 0-1.638.23-2.437.477A20 20 0 0 0 3 9.342V15.5a.5.5 0 0 1-1 0V.5a.5.5 0 0 1 1 0v.282c.226-.079.496-.17.79-.26C4.606.272 5.67 0 6.5 0c.84 0 1.524.277 2.121.519l.043.018C9.286.788 9.828 1 10.5 1c.7 0 1.638-.23 2.437-.477a20 20 0 0 0 1.349-.476l.019-.007.004-.002h.001M14 1.221c-.22.078-.48.167-.766.255-.81.252-1.872.523-2.734.523-.886 0-1.592-.286-2.203-.534l-.008-.003C7.662 1.21 7.139 1 6.5 1c-.669 0-1.606.229-2.415.478A21 21 0 0 0 3 1.845v6.433c.22-.078.48-.167.766-.255C4.576 7.77 5.638 7.5 6.5 7.5c.847 0 1.548.28 2.158.525l.028.01C9.32 8.29 9.86 8.5 10.5 8.5c.668 0 1.606-.229 2.415-.478A21 21 0 0 0 14 7.655V1.222z" />
                    </svg>
                  )}
                </span>
                <input
                  {...register("state", {
                    required: {
                      value: true,
                      message: "State is missing",
                    },
                    onChange: (e) => {
                      updateStateInputField(e.target.value);
                      setOpenSuggestionsState(true);
                    },
                    onBlur: () => {
                      setOpenSuggestionsState(false);
                    },
                  })}
                  onFocus={() => {
                    setOpenSuggestionsState(true);
                    scrollToButtom();
                  }}
                  className={`${
                    errors.state?.message
                      ? "border-[red] border block w-full rounded-r-md px-3 py-2 focus:outline-none appearance-none"
                      : "focus:border-blue-500 border-[#cacaca] rounded-r-md border block w-full px-3 py-2 focus:outline-none appearance-none"
                  }`}
                  type="search"
                  placeholder={`${
                    loadingState ? "Loading States Please wait..." : `State`
                  }`}
                />
              </div>
              <p className="text-[red]">{errors.state?.message}</p>

              {/* displays all states */}
              {openSuggestionsState && (
                <div
                  className={`rounded z-20 absolute ${
                    !stateInputField && "hidden"
                  } space-y-2 h-[200px] w-[300px] overflow-hidden overflow-y-scroll bg-white text-black`}
                >
                  {state?.data?.filter((result) => {
                    return result?.name
                      .toLowerCase()
                      .includes(stateInputField?.toLowerCase());
                  }).length > 0 ? (
                    <>
                      {state?.data
                        ?.filter((result) =>
                          result?.name
                            .toLowerCase()
                            .includes(stateInputField?.toLowerCase())
                        )
                        .map((result, index) => (
                          <p
                            onMouseDown={(e) => {
                              e.preventDefault();
                            }}
                            onClick={(e) => {
                              updateStateInputField(e.target.innerText);
                              setValue("state", e.target.innerText);
                              setOpenSuggestionsState(false);
                              setShowLGAInputField(true);
                              setFocus("lga");
                            }}
                            className="cursor-pointer p-2 text-black hover:bg-gray-200"
                            key={index}
                          >{`${result?.name}`}</p>
                        ))}
                    </>
                  ) : (
                    <p className="p-3">No matching results.</p>
                  )}
                </div>
              )}
            </div>

            {/* LGA field */}
            <div className="pb-3">
              {showLGAInputField && (
                <div className="text-black flex">
                  <span className="inline-flex items-center px-3 text-sm text-gray-900 bg-gray-200 border border-e-0 border-gray-300 rounded-s-md">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-4 h-4"
                      fill="currentColor"
                      viewBox="0 0 16 16"
                    >
                      <path d="M14.778.085A.5.5 0 0 1 15 .5V8a.5.5 0 0 1-.314.464L14.5 8l.186.464-.003.001-.006.003-.023.009a12 12 0 0 1-.397.15c-.264.095-.631.223-1.047.35-.816.252-1.879.523-2.71.523-.847 0-1.548-.28-2.158-.525l-.028-.01C7.68 8.71 7.14 8.5 6.5 8.5c-.7 0-1.638.23-2.437.477A20 20 0 0 0 3 9.342V15.5a.5.5 0 0 1-1 0V.5a.5.5 0 0 1 1 0v.282c.226-.079.496-.17.79-.26C4.606.272 5.67 0 6.5 0c.84 0 1.524.277 2.121.519l.043.018C9.286.788 9.828 1 10.5 1c.7 0 1.638-.23 2.437-.477a20 20 0 0 0 1.349-.476l.019-.007.004-.002h.001M14 1.221c-.22.078-.48.167-.766.255-.81.252-1.872.523-2.734.523-.886 0-1.592-.286-2.203-.534l-.008-.003C7.662 1.21 7.139 1 6.5 1c-.669 0-1.606.229-2.415.478A21 21 0 0 0 3 1.845v6.433c.22-.078.48-.167.766-.255C4.576 7.77 5.638 7.5 6.5 7.5c.847 0 1.548.28 2.158.525l.028.01C9.32 8.29 9.86 8.5 10.5 8.5c.668 0 1.606-.229 2.415-.478A21 21 0 0 0 14 7.655V1.222z" />
                    </svg>
                  </span>
                  <input
                    {...register("LGA", {
                      required: {
                        value: true,
                        message: "LGA is missing",
                      },
                      onChange: (e) => {
                        updateLocalGovAreaInputField(event.target.value);
                        scrollToButtom();
                        setOpenSuggestionsLga(true);
                      },
                      onBlur: () => {
                        setOpenSuggestionsLga(false);
                      },
                    })}
                    onFocus={() => {
                      setOpenSuggestionsLga(false);
                    }}
                    className={`${
                      errors.LGA?.message
                        ? "border-[red] border block w-full rounded-r-md px-3 py-2 focus:outline-none appearance-none"
                        : "focus:border-blue-500 border-[#cacaca] rounded-r-md border block w-full px-3 py-2 focus:outline-none appearance-none"
                    }`}
                    type="search"
                    placeholder={`LGA`}
                  />
                </div>
              )}
              <p className="text-[red]">{errors.LGA?.message}</p>

              {/* displays all localGovarea for a particular state */}
              {openSuggestionsLga && (
                <div
                  className={`rounded z-20 absolute ${
                    !localGovAreaInputField && "hidden"
                  } space-y-2 h-[200px] w-[300px] overflow-hidden overflow-y-scroll bg-white text-black`}
                >
                  {localGovArea?.filter((result) => {
                    return result?.name
                      .toLowerCase()
                      .includes(localGovAreaInputField?.toLowerCase());
                  }).length > 0 ? (
                    <>
                      {localGovArea
                        ?.filter((result) =>
                          result?.name
                            .toLowerCase()
                            .includes(localGovAreaInputField?.toLowerCase())
                        )
                        .map((result, index) => (
                          <p
                            onMouseDown={(e) => {
                              e.preventDefault();
                            }}
                            onClick={(e) => {
                              setValue("LGA", e.target.innerText);
                              setOpenSuggestionsLga(false);
                            }}
                            className="cursor-pointer p-2 text-black hover:bg-gray-200"
                            key={index}
                          >{`${result?.name}`}</p>
                        ))}
                    </>
                  ) : (
                    <p className="p-3">No matching results.</p>
                  )}
                </div>
              )}
            </div>

            {/* submit btn */}
            <p
              onClick={handleSubmit(registerUser)}
              className="m-auto block rounded-full text-center cursor-pointer bg-[#000000] py-[16px] h-[64] text-[#fff] w-[208px]"
            >
              {isLoading ? (
                <span className="loading_Animation_signUp_page">
                  Authenticating...
                </span>
              ) : (
                "Proceed"
              )}
            </p>
            <span ref={scrollToButtomRef}></span>
          </div>
        </div>
      </form>

      {!isLoading && (
        <Modal isOpened={isModalOpen} toggleModel={setIsModalOpen}>
          <h1>Is this information correct?</h1>
          <div className="text-left space-y-3 pt-4">
            <p className="">{completeUserData?.email}</p>
            <p>{`${completeUserData?.firstName} ${completeUserData?.lastName}`}</p>
            <p>{completeUserData?.phoneNumber}</p>
            <p>{completeUserData?.address}</p>
            <p className="">{completeUserData?.propertyName}</p>
            <p className="">{completeUserData?.nearestLandmark}</p>
            <p>{completeUserData?.state}</p>
            <p className="">{completeUserData?.LGA}</p>

            <div className="flex justify-between pt-4">
              <Button
                text={"Edit"}
                className="bg-[#DE3730] rounded-md w-[30%] p-2 text-[#fff]"
                onClick={() => setIsModalOpen(!isModalOpen)}
              />

              <Button
                text={"Proceed"}
                className="bg-[#000000] w-[30%] rounded-md p-2 text-[#fff]"
                onClick={() => proceedRegistration()}
              />
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

export default Register;
