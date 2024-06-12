import { useEffect, useState } from "react";
import PropertyOwners from "./PropertyOwners/PropertyOwners";
import Managers from "./Managers/Managers";
import Excos from "./Exco/Excos";
import AppLoader2 from "../../Components/Loader/AppLoader2";
import Button from "../../Components/Button/button";
import Model from "../../Components/Modal/modal";
import { useLogoutMutation } from "../../Features/AuthSlice/authApi";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

function Admin() {
  const [credenceUsers, setCredenceUsers] = useState("Property Owners");
  function getUsers(e) {
    setCredenceUsers(e.target.value);
  }

  const dispatch = useDispatch();
  const navigate = useNavigate()
  const [logout, { isLoading, isSuccess, data, error }] =
    useLogoutMutation();
  const [openSignOutModal, setOpenSignOutModal] = useState(false);
  useEffect(() => {
    if (data && isSuccess && data.status === "success") {
      navigate("/");
    }
  }, [data, error, navigate, isSuccess]);

  return (
    <div className="bg-white shadow-2xl h-[100vh] p-3 pt-5 rounded-lg space-y-5 w-[95vw] md:w-[80vw] lg:w-[900px] m-auto">
      <div className="flex justify-between">
        <p className="font-Jakarta font-bold">Credence Admin Panel</p>
        <Button
        className="text-red-600"
          text={"Sign Out"}
          onClick={() => {
            setOpenSignOutModal(true);
          }}
        />

        {/* display signout model */}
        <Model
          isOpened={openSignOutModal}
          toggleModel={setOpenSignOutModal}
          btnTextCancle={"Cancle"}
          btnTextContinue={"Sign Out"}
        >
          <div className="space-y-4">
            <p> Are you sure you want to sign out?</p>
            <div className="flex justify-around items-center p-1">
              {isLoading ? (
                <AppLoader2 />
              ) : (
                <>
                  <Button
                    text={"Cancle"}
                    className="bg-[#000000] rounded-md w-[30%] p-2 text-[#fff] disabled"
                    onClick={() => setOpenSignOutModal(!openSignOutModal)}
                  />
                  <Button
                    text={"Sign Out"}
                    className="bg-[#DE3730] w-[30%] rounded-md p-2 text-[#fff]"
                    onClick={() => dispatch(logout)}
                  />
                </>
              )}
            </div>
          </div>
        </Model>
      </div>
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
