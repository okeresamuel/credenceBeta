import { useSelector } from "react-redux";
import { twMerge } from "tailwind-merge";

function ProfilePic({ details, pic, className }) {
  const { userDetails } = useSelector((state) => state.AuthSlice);
  return (
    <div>
      <img
        src={pic}
        className="m-auto mb-3 border rounded-full w-[100px] h-[100px]"
        alt="test pic"
      />
      <p className={twMerge(className, "text-[20px] font-bold")}>
        {`${
          details.role === "admin"
            ? "Admin"
            : `${details.firstName} ${details.lastName}`
        }`}
      </p>
      <p className="text-center">{userDetails?.role}</p>
    </div>
  );
}

export default ProfilePic;
