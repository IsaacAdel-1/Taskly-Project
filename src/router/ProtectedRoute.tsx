import { Navigate, Outlet } from "react-router";
import { getCookie } from "../features/auth/utils/getFromCookies";

export default function ProtectedRoute() {
  const user = getCookie("user_name");

  if (!user) return <Navigate to="/login" replace />;
  return <Outlet />;
}
