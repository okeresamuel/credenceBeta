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

function Register() {
  const propertyNameRef = useRef();
  const addressRef = useRef();
  const scrollToButtomRef = useRef();

  const [state, setState] = useState([]);
  const [localGovArea, setLocalGovArea] = useState([]);
  const [stateInputField, updateStateInputField] = useState("");
  const [localGovAreaInputField, updateLocalGovAreaInputField] = useState("");
  const [openSuggestionsState, setOpenSuggestionsState] = useState(false);
  const [openSuggestionsLga, setOpenSuggestionsLga] = useState(false);

  const loader = usegoogleLoader();
  const { email, propertyType, role } = useParams();
  const navigate = useNavigate();
  const controller = new AbortController();
  const [completeUserData, setCompleteUserData] = useState();
  const [isModalOpen, setIsModalOpen] = useState(false);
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

  //Fetch all states
  useEffect(() => {
    async function getStates() {
      try {
        let result = await axios.get(import.meta.env.VITE_STATE_API_URL, {
          signal: controller.signal,
        });
        setState(result);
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
            <div className="pb-3 text-black">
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
                    ? "border-[red] border block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                    : "focus:border-blue-500 border-[#cacaca] border block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                }`}
                type="email"
                placeholder="you@example.com"
              />
              <p className="text-[red]">{errors.email?.message}</p>
            </div>

            {/* firstName field */}
            <div className="pb-3 text-black">
              <input
                {...register("firstName", {
                  required: {
                    value: true,
                    message: "First name is missing.",
                  },
                  maxLength: {
                    value: 15,
                    message: "First name should not be more than 15 characters",
                  },
                  minLength: {
                    value: 6,
                    message: "First name should not be less than  6 characters",
                  },
                  pattern: {
                    value: /^[A-Za-z0-9]*$/,
                    message:
                      "First name should contain only letters and numbers",
                  },
                })}
                className={`${
                  errors.firstName?.message
                    ? "border-[red] border block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                    : "focus:border-blue-500 border border-[#cacaca] block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                }`}
                name="firstName"
                type="text"
                placeholder="First Name"
              />
              <p className="text-[red]">{errors.firstName?.message}</p>
            </div>

            {/* lastName field */}
            <div className="pb-3 text-black">
              <input
                {...register("lastName", {
                  required: {
                    value: true,
                    message: "Last name is missing.",
                  },
                  maxLength: {
                    value: 15,
                    message: "Last name should not be more than 15 characters",
                  },
                  pattern: {
                    value: /^[A-Za-z0-9]*$/,
                    message:
                      "Last name should contain only letters and numbers",
                  },
                })}
                className={`${
                  errors.lastName?.message
                    ? "border-[red] border block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                    : "focus:border-blue-500 border border-[#cacaca] block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                }`}
                name="lastName"
                type="text"
                placeholder="Last Name"
              />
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
                      backgroundColor: "#fffeff",
                      transition: "ease-in",
                      border: `${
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
              {/* Address field */}

              {propertyType !== "Estate" && (
                <div className="pb-3 text-black">
                  <Controller
                    control={control}
                    name="address"
                    rules={{
                      required: {
                        value: true,
                        message: "Address is missing",
                      },
                    }}
                    render={({ field: { onChange, onBlur, ref } }) => (
                      <input
                        ref={addressRef}
                        onChange={onChange}
                        onBlur={onBlur}
                        className={`${
                          errors.address?.message
                            ? "border-[red] border block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                            : "focus:border-blue-500 border border-[#cacaca] block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                        }`}
                        placeholder={`Address`}
                      />
                    )}
                  />
                  <p className="text-[red]">{errors?.address?.message}</p>
                </div>
              )}

              {/* EstateName field */}
              <div className="pb-3 text-black">
                <Controller
                  control={control}
                  name="propertyName"
                  rules={{
                    required: {
                      value: true,
                      message: "Property name is missing",
                    },
                  }}
                  defaultValue=""
                  render={({ field: { onChange, onBlur, ref } }) => (
                    <input
                      ref={propertyNameRef}
                      onChange={onChange}
                      onBlur={onBlur}
                      className={`${
                        errors.propertyName?.message
                          ? "border-[red] border block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                          : "focus:border-blue-500 border border-[#cacaca] block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                      }`}
                      placeholder={`Type your ${propertyType} name`}
                    />
                  )}
                />
                <p className="text-[red]">{errors?.propertyName?.message}</p>
              </div>

              {/* Nearest BusStop field */}
              <div className="pb-3 text-black">
                <input
                  {...register("nearestLandmark", {
                    required: {
                      value: true,
                      message: "Nearest bus stop is missing",
                    },
                  })}
                  className={`${
                    errors.nearestLandmark?.message
                      ? "border-[red] border block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                      : "focus:border-blue-500 border-[#cacaca] border block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                  }`}
                  type="text"
                  placeholder="Nearest Bus stop/Landmark"
                />
                <p className="text-[red]">{errors.nearestLandmark?.message}</p>
              </div>
            </>

            {/* State field */}
            <div className="pb-3 text-black relative">
              <input
                {...register("state", {
                  required: {
                    value: true,
                    message: "State is missing",
                  },
                  onChange: (e) => {
                    updateStateInputField(e.target.value);
                  },
                  onBlur: () => {
                    setOpenSuggestionsState(false);
                  },
                })}
                onFocus={() => {
                  setOpenSuggestionsState(true);
                  scrollToButtom();
                }}
                value={stateInputField}
                className={`${
                  errors.state?.message
                    ? "border-[red] border block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                    : "focus:border-blue-500 border-[#cacaca] border block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                }`}
                type="search"
                placeholder="State"
              />
              <p className="text-[red]">{errors.state?.message}</p>

              {/* displays all states */}
              {openSuggestionsState && (
                <div
                  className={`rounded z-20 absolute ${
                    !stateInputField && "hidden"
                  } space-y-2 h-[200px] w-[300px] overflow-hidden overflow-y-scroll bg-white text-black`}
                >
                  {state?.data
                    ?.filter((result) => {
                      if (
                        result?.name
                          .toLowerCase()
                          .includes(stateInputField?.toLowerCase())
                      ) {
                        return <p>{result?.name}</p>;
                      }
                    })
                    .map((state, index) => (
                      <p
                        onMouseDown={(e) => {
                          e.preventDefault();
                        }}
                        onClick={(e) => {
                          updateStateInputField(e.target.innerText);
                          setValue("state", e.target.innerText);
                          setOpenSuggestionsState(false);
                          setFocus("lga");
                        }}
                        className="cursor-pointer p-2 text-black hover:bg-gray-200"
                        key={index}
                      >{`${state?.name}`}</p>
                    ))}
                </div>
              )}
            </div>

            {/* LGA field */}
            <div className="pb-3 text-black">
              <input
                {...register("LGA", {
                  required: {
                    value: true,
                    message: "LGA is missing",
                  },
                  onChange: (event) => {
                    updateLocalGovAreaInputField(event.target.value);
                    scrollToButtom();
                  },
                  onBlur: () => {
                    setOpenSuggestionsLga(false);
                  },
                  disabled: !stateInputField && true,
                })}
                value={localGovAreaInputField}
                onFocus={() => {
                  setOpenSuggestionsLga(true);
                }}
                className={`${
                  errors.LGA?.message
                    ? "border-[red] border block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                    : "focus:border-blue-500 border-[#cacaca] border block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                }`}
                type="search"
                placeholder="LGA"
              />
              <p className="text-[red]">{errors.LGA?.message}</p>

              {/* displays all localGovarea for a particular state */}
              {openSuggestionsLga && (
                <div
                  className={`rounded z-20 absolute ${
                    !localGovAreaInputField && "hidden"
                  } space-y-2 h-[200px] w-[300px] overflow-hidden overflow-y-scroll bg-white text-black`}
                >
                  {localGovArea
                    ?.filter((result) => {
                      if (
                        result?.name
                          .toLowerCase()
                          .includes(localGovAreaInputField?.toLowerCase())
                      ) {
                        return <p>{result?.name}</p>;
                      }
                    })
                    .map((state, index) => (
                      <p
                        onMouseDown={(e) => {
                          e.preventDefault();
                        }}
                        onClick={(e) => {
                          updateLocalGovAreaInputField(e.target.innerText);
                          setOpenSuggestionsLga(false);
                        }}
                        className="cursor-pointer p-2 text-black hover:bg-gray-200"
                        key={index}
                      >{`${state?.name}`}</p>
                    ))}
                </div>
              )}
            </div>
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
