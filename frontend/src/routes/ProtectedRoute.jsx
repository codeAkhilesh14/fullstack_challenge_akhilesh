import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { Loader } from "../components/ui/Loader.jsx";

export const ProtectedRoute = () => {
  const { user, bootstrapping } = useSelector((state) => state.auth);
  const location = useLocation();

  if (bootstrapping) return <Loader label="Restoring session" />;
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />;
  return <Outlet />;
};
