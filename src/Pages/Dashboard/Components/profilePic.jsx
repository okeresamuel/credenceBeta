import { twMerge } from "tailwind-merge";
function ProfilePic({ details, pic, className }) {
  return (
    <div className="space-y-3">
      <img src={pic} className="m-auto border rounded-full w-[100px] h-[100px]" alt="test pic" />
      <p className={twMerge(className, "text-[20px] font-bold")}>
        {`${
          details.role === "admin"
            ? "Admin"
            : `${details.firstName} ${details.lastName}`
        }`}
      </p>
    </div>
  );
}

export default ProfilePic;
