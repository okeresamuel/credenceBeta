import { useLocation } from "react-router-dom";
import Input from "../../../Components/Input/input";

function PropertyDetails() {
  const details = useLocation()?.state?.propertyDetails;
  console.log(details);

  return (
    <div className="bg-white shadow-2xl h-[100vh]  p-6 rounded-lg space-y-5 w-[95vw] md:w-[80vw] lg:w-[900px] m-auto">
      <p>
        Property Name <span className="font-bold">{details?.propertyName}</span>
      </p>
      <p>
        Property Type <span className="font-bold">{details?.propertyType}</span>
      </p>
      <div className="space-y-3">
        <p className="border rounded-md p-3">Country: {details.country}</p>
        <p className="border rounded-md p-3">State: {details.state}</p>
        <p className="border rounded-md p-3">LGA: {details.LGA}</p>
        <p className="border rounded-md p-3">
          Account Number: {details?.account.account_number}
        </p>
        <p className="border rounded-md p-3">
          Account Name: {details?.account.account_name}
        </p>
        <p className="border rounded-md p-3">Address: {details?.address}</p>
      </div>
    </div>
  );
}

export default PropertyDetails;
