import { useDispatch, useSelector } from "react-redux";
import ProfilePic from "./Components/profilePic";
import testProfilePic from "../../assets/svgs/credenceTestProfilePic.svg";
import Button from "../../Components/Button/button";
import { useLogoutMutation } from "../../Features/AuthSlice/authApi";
import { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";

function Settings() {
  const { userDetails } = useSelector((state) => state.AuthSlice);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [logout, { isLoading, isSuccess, data, isError, error }] =
    useLogoutMutation();

  useEffect(() => {
    console.log(isError, error);
  }, [isError, error]);

  useEffect(() => {
    if (data && isSuccess && data.status === "success") {
      navigate("/");
    }
  }, [data, error, navigate, isSuccess]);

  return (
    <div className={"bg-white p-[18px] sm:space-y-20 rounded-xl"}>
      <div className="h-[135px] sm:block hidden pt-5">
        <ProfilePic
          details={userDetails}
          pic={testProfilePic}
          className={"sm:block sm:text-center font-bold text-center"}
        />
      </div>

      <div className="sm:space-y-8">
        <div className="space-y-6">
          <div className="space-y-[4px]">
            <p className="sm:text-sm">Your Account Number</p>
            <p className="text-sm shadow-sm font-medium tracking-wider pb-1">
              0000000000
            </p>
          </div>

          <div className="space-y-[4px]">
            <p className="sm:text-sm">Phone Number</p>
            <p className="text-sm shadow-sm font-medium tracking-wider pb-1">
              {userDetails.phoneNumber}
            </p>
          </div>

          <div className="space-y-[4px]">
            <p className="sm:text-sm">Email</p>
            <p className="text-sm shadow-sm font-medium tracking-wider pb-1">
              {userDetails.email}
            </p>
          </div>

          {userDetails?.role !== "admin" && (
            <div className="shadow-sm flex justify-between items-center">
              <div className="space-y-[4px]">
                <p className="sm:text-sm">Your Property</p>
                <p className="text-sm font-medium tracking-wider pb-1">
                  {userDetails.propertyType}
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

      <div className="text-center">
        {isLoading ? (
          <p className="loading_Animation_signUp_page text-center text-base font-bold m-0 text-[#DE3730]">
            logging out...
          </p>
        ) : (
          <Button
            text={"Logout"}
            onClick={() => {
              dispatch(logout);
            }}
            className={`text-base font-bold hidden m-0 sm:block w-[100%] text-[#DE3730] p-3 rounded-md`}
          />
        )}
      </div>
    </div>
  );
}

export default Settings;
