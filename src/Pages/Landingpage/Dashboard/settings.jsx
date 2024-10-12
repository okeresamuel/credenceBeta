import { useDispatch, useSelector } from "react-redux";
import ProfilePic from "./Components/profilePic";
import Button from "../../Components/Button/button";
import { useLogoutMutation } from "../../Features/AuthSlice/authApi";
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Model from "../../Components/Modal/modal";
import AppLoader2 from "../../Components/Loader/AppLoader2";

function Settings() {
  const { userDetails } = useSelector((state) => state?.AuthSlice);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [logout, { isLoading, isSuccess, data, isError, error }] =
    useLogoutMutation();
  const [openSignOutModal, setOpenSignOutModal] = useState(false);

  useEffect(() => {
    if (data && isSuccess && data?.status === "success") {
      navigate("/");
    }
  }, [data, error, navigate, isSuccess]);

  return (
    <div className={"bg-white h-[100vh] pt-5 sm:pt-0 rounded-xl"}>
      <div className="sm:space-y-20">
        <div className="h-[25vh] sm:block hidden pt-5">
          <ProfilePic
            details={userDetails}
            pic={userDetails?.profileImage}
            className={"sm:block sm:text-center font-bold text-center"}
          />
        </div>

        <div>
          <div className="space-y-6">
            <div className="space-y-[4px] shadow-sm  px-4">
              {userDetails?.property?.map((property, index) => (
                <div key={index}>
                  <p className="sm:text-sm">
                    {property?.propertyName} account number
                  </p>
                  <p className="text-sm font-medium tracking-wider pb-1">
                    {property?.account?.account_number}
                  </p>
                </div>
              ))}
            </div>

            <div className="space-y-[4px] shadow-sm px-4">
              <p className="sm:text-sm">Your phone number</p>
              <p className="text-sm font-medium tracking-wider pb-1">
                {userDetails?.phoneNumber}
              </p>
            </div>

            <div className="space-y-[4px] shadow-sm px-4">
              <p className="sm:text-sm">Your email</p>
              <p className="text-sm font-medium tracking-wider pb-1">
                {userDetails?.email}
              </p>
            </div>

            {userDetails?.role !== "admin" && (
              <div className="shadow-sm px-4 flex justify-between items-center">
                <div className="space-y-[4px]">
                  <p className="sm:text-sm">Your type of property</p>
                  <p className="text-sm font-medium tracking-wider pb-1">
                    {userDetails?.propertyType}
                  </p>
                </div>
                <Link to={"/dashboard/verifyproperty"}>
                  <Button
                    text={"Verify"}
                    className={
                      "text-base bg-black text-white p-2 w-[70px] rounded-xl"
                    }
                  />
                </Link>
              </div>
            )}
          </div>
        </div>

        <div className="text-center w-[100%] py-4 bottom-0">
          <Button
            text={"Sign Out"}
            onClick={() => setOpenSignOutModal(true)}
            className={`text-base w-[100%] text-center font-bold hidden m-0 sm:block text-[#DE3730] rounded-md`}
          />
        </div>
      </div>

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
  );
}

export default Settings;
