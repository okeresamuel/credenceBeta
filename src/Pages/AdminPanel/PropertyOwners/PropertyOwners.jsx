import Button from "../../../Components/Button/button";
import { useGetPropertyOwnersQuery } from "../../../Features/AuthSlice/userApi";
import Loader from "../../../Components/Loader/AppLoader";
import { useDispatch } from "react-redux";
import { setPropertyOwner } from "../../../Features/AuthSlice/authSlice";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

function PropertyOwners() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { data, isError, isLoading } = useGetPropertyOwnersQuery();

  useEffect(() => {
    console.log(data);
  }, [data]);

  return (
    <div className="bg-white rounded-lg space-y-5">
      {isLoading && <Loader />}
      {data?.data?.length === 0 && <p>Yikes! We have 0 (zero) property owners to show on credence!</p> }
      {isError && <p>An Error occured while trying to fetch data</p>}
      {data?.data?.map((data, index) => {
        return (
          <div
            key={index}
            className={`flex py-2 border px-2 rounded-lg justify-between items-center ${
              index % 2 === 0 ? "bg-[#e7e9eb]" : ""
            }`}
          >
            <p>
              {data.firstName} {data.lastName}
            </p>
            <div className="">
              <Button
                onClick={() => {
                  dispatch(setPropertyOwner(data));
                  navigate(`/admin/propertyowner/info`, {
                    state: { property:data?.property },
                  });
                }}
                className={`${
                  data.isVerified === true
                    ? "bg-green-600 py-[5px] h-[64] sm:w-[80px] sm:text-[14px] text-[white] w-[100px]"
                    : "bg-red-600 py-[5px] h-[64] sm:w-[80px] sm:text-[14px] text-[white] w-[100px]"
                }`}
                text={data.isVerified === true ? "Verified" : "Unverified"}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default PropertyOwners;
