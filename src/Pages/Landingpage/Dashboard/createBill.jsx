import { useForm } from "react-hook-form";
import Button from "../../Components/Button/button";
import { useCreateBillMutation } from "../../Features/AuthSlice/userApi";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";

function CreateBill() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const { userDetails } = useSelector((state) => state.AuthSlice);
  const [billName, setBillName] = useState();

  const [
    createBill,
    {
      isLoading: isCreateBillLoading,
      data: createBillResult,
      error: creatingBillError,
      isError,
      isSuccess,
    },
  ] = useCreateBillMutation();

  const [propertyName, setPropertyName] = useState();
  const [_, setSelectedFrequency] = useState();

  function startCreatingBill(data) {
    let updatedData = {
      ...data,
      property: propertyName.split("|")[1],
    };

    setBillName(updatedData.billName);
    createBill(updatedData);
  }

  // handle success for creating bills
  useEffect(() => {
    if (createBillResult) {
      toast.success(`${billName} was created successfully`);
    }
  }, [createBillResult]);

  //handle error for creating bills
  useEffect(() => {
    if (
      creatingBillError?.status === 403 &&
      creatingBillError?.data?.message === "Property is not verified"
    ) {
      toast.error(creatingBillError?.data?.message);
    } else if (creatingBillError) {
      toast.error(
        "An error occored while trying to create a bill. Please try again letter."
      );
    }
  }, [creatingBillError]);

  return (
    <div className="bg-white space-y-10 relative h-[calc(100vh-40px)] p-[20px] rounded-xl">
      <h1 className="text-left font-bold text-[30px]">Create a bill</h1>
      <div className="flex justify-center items-center">
        <div className="w-[100%]">
          <form className="w-[100%] mx-auto space-y-2">
            <label htmlFor="website-admin" className="block">
              {!errors.property?.message && "Property Name"}
            </label>

            <p className="text-[red] mb-2">{errors?.property?.message}</p>
            <select
              id="small"
              name="property"
              {...register("property", {
                required: {
                  value: true,
                  message: "Property name is missing",
                },
                onChange: (event) => {
                  setPropertyName(event.target.value);
                },
              })}
              className={`${
                errors?.property?.message
                  ? "border-[red] block w-full px-3 py-2 text-sm  border text-black rounded-lg bg-white outline-none dark:border-gray-600 dark:placeholder-gray-400  dark:focus:ring-blue-500 dark:focus:border-blue-500"
                  : "border-gray-300 block w-full px-3 py-2 text-sm text-black border rounded-lg bg-white outline-none dark:border-gray-600 dark:placeholder-gray-400  dark:focus:ring-blue-500 dark:focus:border-blue-500"
              }`}
            >
              <option value={""}>{"Property name"}</option>
              {userDetails?.property?.map((property) => {
                return (
                  <option
                    key={property._id}
                    value={`${property.propertyName}|${property._id}`}
                  >
                    {property.propertyName}
                  </option>
                );
              })}
            </select>

            <label htmlFor="website-admin" className="block">
              {!errors.billCategory?.message && "Bill Category"}
            </label>
            <p className="text-[red] mb-2">{errors?.billCategory?.message}</p>
            <select
              id="small"
              name="property"
              {...register("billCategory", {
                required: {
                  value: true,
                  message: "Bill category is missing",
                },
                onChange: (event) => {
                  setPropertyName(event.target.value);
                },
              })}
              className={`${
                errors?.billCategory?.message
                  ? "border-[red] block w-full px-3 py-2 text-sm  border text-black rounded-lg bg-white outline-none dark:border-gray-600 dark:placeholder-gray-400  dark:focus:ring-blue-500 dark:focus:border-blue-500"
                  : "border-gray-300 block w-full px-3 py-2 text-sm text-black border rounded-lg bg-white outline-none dark:border-gray-600 dark:placeholder-gray-400  dark:focus:ring-blue-500 dark:focus:border-blue-500"
              }`}
            >
              <option value={""}>{"Bill Category"}</option>
              <option value={"Estate Bills"}>{"Estate Bills"}</option>
              <option value={"Service Charges"}>{"Service Charges"}</option>
              <option value={"Utility Bills"}>{"Utility Bills"}</option>
              <option value={"Rent"}>{"Rent"}</option>
            </select>

            {errors.billName?.message ? (
              <p className="text-[red]">{errors.billName?.message}</p>
            ) : (
              <label htmlFor="billName" className="block">
                Bill Name
              </label>
            )}
            <div className="flex">
              <span className="inline-flex items-center px-3 text-sm text-gray-900 bg-gray-200 border border-e-0 border-gray-300 rounded-s-md dark:bg-gray-600 dark:text-gray-400 dark:border-gray-600">
                <svg
                  className="w-4 h-4"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 16 16"
                >
                  <path d="M3 4.5a.5.5 0 0 1 .5-.5h6a.5.5 0 1 1 0 1h-6a.5.5 0 0 1-.5-.5m0 2a.5.5 0 0 1 .5-.5h6a.5.5 0 1 1 0 1h-6a.5.5 0 0 1-.5-.5m0 2a.5.5 0 0 1 .5-.5h6a.5.5 0 1 1 0 1h-6a.5.5 0 0 1-.5-.5m0 2a.5.5 0 0 1 .5-.5h6a.5.5 0 0 1 0 1h-6a.5.5 0 0 1-.5-.5m0 2a.5.5 0 0 1 .5-.5h6a.5.5 0 0 1 0 1h-6a.5.5 0 0 1-.5-.5M11.5 4a.5.5 0 0 0 0 1h1a.5.5 0 0 0 0-1zm0 2a.5.5 0 0 0 0 1h1a.5.5 0 0 0 0-1zm0 2a.5.5 0 0 0 0 1h1a.5.5 0 0 0 0-1zm0 2a.5.5 0 0 0 0 1h1a.5.5 0 0 0 0-1zm0 2a.5.5 0 0 0 0 1h1a.5.5 0 0 0 0-1z" />
                  <path d="M2.354.646a.5.5 0 0 0-.801.13l-.5 1A.5.5 0 0 0 1 2v13H.5a.5.5 0 0 0 0 1h15a.5.5 0 0 0 0-1H15V2a.5.5 0 0 0-.053-.224l-.5-1a.5.5 0 0 0-.8-.13L13 1.293l-.646-.647a.5.5 0 0 0-.708 0L11 1.293l-.646-.647a.5.5 0 0 0-.708 0L9 1.293 8.354.646a.5.5 0 0 0-.708 0L7 1.293 6.354.646a.5.5 0 0 0-.708 0L5 1.293 4.354.646a.5.5 0 0 0-.708 0L3 1.293zm-.217 1.198.51.51a.5.5 0 0 0 .707 0L4 1.707l.646.647a.5.5 0 0 0 .708 0L6 1.707l.646.647a.5.5 0 0 0 .708 0L8 1.707l.646.647a.5.5 0 0 0 .708 0L10 1.707l.646.647a.5.5 0 0 0 .708 0L12 1.707l.646.647a.5.5 0 0 0 .708 0l.509-.51.137.274V15H2V2.118z" />
                </svg>
              </span>
              <input
                {...register("billName", {
                  required: {
                    value: true,
                    message: "Bill name is missing",
                  },
                })}
                className={`${
                  errors.billName?.message
                    ? "border-red-500 border block w-full rounded-none rounded-r-md px-3 py-2 focus:outline-none appearance-none"
                    : "focus:border-blue-500 border block w-full rounded-none rounded-r-md px-3 py-2 focus:outline-none appearance-none"
                }`}
                type="text"
                id="billName"
                placeholder="Security levy, rent, utility bills..."
              />
            </div>

            {errors.amount?.message ? (
              <p className="text-[red]">{errors.amount?.message}</p>
            ) : (
              <label htmlFor="Amount" className="block">
                Amount
              </label>
            )}
            <div className="flex">
              <span className="inline-flex items-center px-3 text-sm text-gray-900 bg-gray-200 border border-e-0 border-gray-300 rounded-s-md dark:bg-gray-600 dark:text-gray-400 dark:border-gray-600">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  className="w-4 h-4"
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                >
                  <path
                    fillRule="evenodd"
                    d="M11 15a4 4 0 1 0 0-8 4 4 0 0 0 0 8m5-4a5 5 0 1 1-10 0 5 5 0 0 1 10 0"
                  />
                  <path d="M9.438 11.944c.047.596.518 1.06 1.363 1.116v.44h.375v-.443c.875-.061 1.386-.529 1.386-1.207 0-.618-.39-.936-1.09-1.1l-.296-.07v-1.2c.376.043.614.248.671.532h.658c-.047-.575-.54-1.024-1.329-1.073V8.5h-.375v.45c-.747.073-1.255.522-1.255 1.158 0 .562.378.92 1.007 1.066l.248.061v1.272c-.384-.058-.639-.27-.696-.563h-.668zm1.36-1.354c-.369-.085-.569-.26-.569-.522 0-.294.216-.514.572-.578v1.1zm.432.746c.449.104.655.272.655.569 0 .339-.257.571-.709.614v-1.195z" />
                  <path d="M1 0a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h4.083q.088-.517.258-1H3a2 2 0 0 0-2-2V3a2 2 0 0 0 2-2h10a2 2 0 0 0 2 2v3.528c.38.34.717.728 1 1.154V1a1 1 0 0 0-1-1z" />
                  <path d="M9.998 5.083 10 5a2 2 0 1 0-3.132 1.65 6 6 0 0 1 3.13-1.567" />
                </svg>
              </span>

              <input
                {...register("amount", {
                  required: {
                    value: true,
                    message: "Amount is missing.",
                  },
                })}
                className={`${
                  errors.amount?.message
                    ? "border-red-500 border block w-full rounded-none rounded-r-md px-3 py-2 focus:outline-none appearance-none"
                    : "focus:border-blue-500 border block w-full rounded-none rounded-r-md px-3 py-2 focus:outline-none appearance-none"
                }`}
                type="number"
                placeholder="Amount"
                id="Amount"
              />
            </div>

            {errors.dueDate?.message ? (
              <p className="text-[red]">{errors.dueDate?.message}</p>
            ) : (
              <label htmlFor="DueDate" className="block">
                Due Date
              </label>
            )}
            <div className="flex">
              <span className="inline-flex items-center px-3 text-sm text-gray-900 bg-gray-200 border border-e-0 border-gray-300 rounded-s-md dark:bg-gray-600 dark:text-gray-400 dark:border-gray-600">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 16 16"
                >
                  <path d="M14 0H2a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2M1 3.857C1 3.384 1.448 3 2 3h12c.552 0 1 .384 1 .857v10.286c0 .473-.448.857-1 .857H2c-.552 0-1-.384-1-.857z" />
                  <path d="M6.5 7a1 1 0 1 0 0-2 1 1 0 0 0 0 2m3 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2m3 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2m-9 3a1 1 0 1 0 0-2 1 1 0 0 0 0 2m3 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2m3 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2m3 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2m-9 3a1 1 0 1 0 0-2 1 1 0 0 0 0 2m3 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2m3 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2" />
                </svg>
              </span>
              <input
                {...register("dueDate", {
                  required: {
                    value: true,
                    message: "Due Date is missing.",
                  },
                })}
                className={`${
                  errors.dueDate?.message
                    ? "border-red-500 border block w-full rounded-none rounded-r-md px-3 py-2 focus:outline-none appearance-none"
                    : "focus:border-blue-500 border block w-full rounded-none rounded-r-md px-3 py-2 focus:outline-none appearance-none"
                }`}
                type="date"
                id="DueDate"
                placeholder="Due Date"
              />
            </div>

            {errors.frequency?.message ? (
              <p className="text-[red]">{errors.frequency?.message}</p>
            ) : (
              <label className="block">Frequency</label>
            )}
            <select
              {...register("frequency", {
                required: {
                  value: true,
                  message: "Frequency is missing",
                },
                onChange: (event) => {
                  setSelectedFrequency(event.target.value);
                },
              })}
              className={`${
                errors?.frequency?.message
                  ? "border-[red] block w-full px-3 py-2 text-sm  border text-black rounded-lg bg-white outline-none dark:border-gray-600 dark:placeholder-gray-400  dark:focus:ring-blue-500 dark:focus:border-blue-500"
                  : "border-gray-300 block w-full px-3 py-2 text-sm text-black border rounded-lg bg-white outline-none dark:border-gray-600 dark:placeholder-gray-400  dark:focus:ring-blue-500 dark:focus:border-blue-500"
              }`}
            >
              <option value={""}>Frequency:</option>
              <option value={"One-time"}>One-time</option>
              <option value={"Monthly"}>Monthly</option>
              <option value={"Quarterly"}>Quarterly</option>
              <option value={"Biannually"}>Biannually</option>
              <option value={"Annually"}>Annually</option>
            </select>

            {isCreateBillLoading ? (
              <div className="bg-black block text-white text-center rounded-md m-auto py-3 relative top-[10px]">
                <p className="loading_Animation_signUp_page ">
                  Creating bill...
                </p>
              </div>
            ) : (
              <Button
                className={
                  "bg-black block text-white w-full rounded-md py-3 relative top-[10px]"
                }
                onClick={handleSubmit(startCreatingBill)}
                text={`Create a bill`}
              />
            )}
          </form>
        </div>
      </div>
    </div>
  );
}

export default CreateBill;
