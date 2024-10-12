function GetUserProperty({
  register,
  errors,
  setPropertyType,
  data,
  propertyPlaceholder,
}) {
  return (
    <>
      <p className="text-[red] mb-2">{errors?.property?.message}</p>
      <select
        id="small"
        name="propertyType"
        {...register("property", {
          required: {
            value: true,
            message: "Property type is missing",
          },
          onChange: (event) => {
            setPropertyType(event.target.value);
          },
        })}
        className={`${
          errors?.property?.message
            ? "border-[red] block w-full px-3 py-2 text-sm  border text-black rounded-lg bg-white outline-none dark:border-gray-600 dark:placeholder-gray-400  dark:focus:ring-blue-500 dark:focus:border-blue-500"
            : "border-gray-300 block w-full px-3 py-2 text-sm text-black border rounded-lg bg-white outline-none dark:border-gray-600 dark:placeholder-gray-400  dark:focus:ring-blue-500 dark:focus:border-blue-500"
        }`}
      >
        <option value={""}>{propertyPlaceholder}</option>
        {data?.data?.properties?.map((property) => {
          return (
            <option
              key={property._id}
              value={`${property.propertyType}|${property._id}`}
            >
              {property.propertyType}
            </option>
          );
        })}
      </select>
    </>
  );
}

export default GetUserProperty;
