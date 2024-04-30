import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
function PublicRoutes() {
  const { userDetails } = useSelector((state) => state.AuthSlice);
  return userDetails?.token ? <Navigate to="/dashboard/overview" replace /> : <Outlet />;
}

export default PublicRoutes;
