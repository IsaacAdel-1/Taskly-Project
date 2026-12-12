import { Navigate, Outlet } from "react-router";
import { getCookie } from "../features/auth/utils/getFromCookies";

export default function GuestRoute() {
  const user = getCookie("user_name");

  if (!user) return <Outlet />;
  return <Navigate to="/projects" replace />;
}
