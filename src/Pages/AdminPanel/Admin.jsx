import { useState } from "react";
import PropertyOwners from "./PropertyOwners/PropertyOwners";
import Managers from "./Managers/Managers";
import Excos from "./Exco/Excos";

function Admin() {
  const [credenceUsers, setCredenceUsers] = useState("Property Owners");

  function getUsers(e) {
    setCredenceUsers(e.target.value);
  }

  return (
    <div className="bg-white p-3 rounded-lg space-y-5">
      <p>Admin Panel</p>
      <select
        onChange={getUsers}
        id="small"
        name="propertyType"
        className="border-gray-300 block w-full px-3 py-2 text-sm text-black border rounded-lg bg-white outline-none dark:border-gray-600 dark:placeholder-gray-400  dark:focus:ring-blue-500 dark:focus:border-blue-500"
      >
        <option value={"Property Owners"}>Property Owners</option>
        <option value={"Managers"}>Managers</option>
        <option value={"Excos"}>Excos</option>
      </select>

      {credenceUsers === "Property Owners" && <PropertyOwners />}
      {credenceUsers === "Managers" && <Managers />}
      {credenceUsers === "Excos" && <Excos />}
    </div>
  );
}

export default Admin;
