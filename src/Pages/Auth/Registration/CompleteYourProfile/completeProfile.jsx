import credenceSignupImage from "../../../../assets/svgs/credenceSignupImage.svg";
import { Link, useParams } from "react-router-dom";
import { Controller, useForm } from "react-hook-form";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import "./completeProfile.css";
import { useEffect, useRef, useState } from "react";
import axios from "axios";
import usegoogleLoader from "../../../../Hooks/useGoogleApi/googleApi";

function Register() {
  const estateNameRef = useRef();
  const addressRef = useRef();
  const scrollToButtomRef = useRef();

  const [state, setState] = useState([]);
  const [localGovArea, setLocalGovArea] = useState([]);
  const [stateInputField, updateStateInputField] = useState("");
  const [localGovAreaInputField, updateLocalGovAreaInputField] = useState("");
  const [openSuggestionsState, setOpenSuggestionsState] = useState(false);
  const [openSuggestionsLga, setOpenSuggestionsLga] = useState(false);

  const loader = usegoogleLoader();
  const { email, propertyType } = useParams();
  const controller = new AbortController();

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
    console.log(userInfo);
  }

  //AUTO SEARCH Fields
  useEffect(() => {
    (async () => {
      const { Autocomplete } = await loader.importLibrary("places");
      let autocomplete1 = new Autocomplete(estateNameRef?.current);
      let autocomplete2 = new Autocomplete(addressRef?.current);

      autocomplete1.addListener("place_changed", () => {
        const place = autocomplete1.getPlace();
        if (place.geometry === undefined) {
          return;
        }
        setValue("estateName", `${place.formatted_address}`);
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

        <div className="w-[50vw] sm768:w-[95vw] overflow-x-hidden overflow-y-scroll sm768:overflow-y-auto sm768:rounded sm768:bg-[#0000003b] sm768:text-[white] p-5 pr-10 sm768:pr-5 sm768:top-1/2 sm768:left-1/2 sm768:transform sm768:-translate-x-1/2 sm768:-translate-y-1/2 relative">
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
                    value:
                      /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/,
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
                  minLength: {
                    value: 13,
                    message: "Phone number should not be less than 10",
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

            {/* EstateName field */}
            <div className="pb-3 text-black">
              <Controller
                control={control}
                name="estateName"
                rules={{
                  required: {
                    value: true,
                    message: "Estate name is missing",
                  },
                }}
                render={({ field: { onChange, onBlur, ref } }) => (
                  <input
                    ref={estateNameRef}
                    onChange={onChange}
                    onBlur={onBlur}
                    className={`${
                      errors.estateName?.message
                        ? "border-[red] border block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                        : "focus:border-blue-500 border border-[#cacaca] block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                    }`}
                    placeholder={`Type your ${propertyType} name`}
                  />
                )}
              />
              <p className="text-[red]">{errors?.estateName?.message}</p>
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

              {/* Nearest BusStop field */}
              <div className="pb-3 text-black">
                <input
                  {...register("nearestBusStop", {
                    required: {
                      value: true,
                      message: "Nearest bus stop is missing",
                    },
                  })}
                  className={`${
                    errors.nearestBusStop?.message
                      ? "border-[red] border block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                      : "focus:border-blue-500 border-[#cacaca] border block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                  }`}
                  type="text"
                  placeholder="Nearest Bus stop/Landmark"
                />
                <p className="text-[red]">{errors.nearestBusStop?.message}</p>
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
                {...register("lga", {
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
                  errors.lga?.message
                    ? "border-[red] border block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                    : "focus:border-blue-500 border-[#cacaca] border block w-full rounded-md px-3 py-2 focus:outline-none appearance-none"
                }`}
                type="search"
                placeholder="LGA"
              />
              <p className="text-[red]">{errors.lga?.message}</p>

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
              className="m-auto block rounded-full text-center bg-[#000000] py-[16px] h-[64] text-[#fff] w-[208px]"
            >
              Proceed
            </p>
            <span ref={scrollToButtomRef}></span>
          </div>
        </div>
      </form>
    </div>
  );
}
export default Register;
