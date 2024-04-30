import { Outlet, Navigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import usePersistLogin from "../../Hooks/usePersist/persist";

const ProtectedRoutes = () => {
  const { userDetails } = useSelector((state) => state.AuthSlice);
  const [persist] = usePersistLogin();
  const location = useLocation();

  if (userDetails?.token && persist === true) {
    return <Outlet />;
  } else if (userDetails?.token && persist === false) {
    return <Outlet />;
  } else if (!userDetails?.authToken) {
    return <Navigate to={"/login"} state={{ from: location }} replace />;
  }
};

export default ProtectedRoutes;
