import { Navigate, Outlet } from "react-router";
import { getSession } from "../features/auth/lib/session";

export default function GuestRoute() {
  const user = getSession();

  if (!user) return <Outlet />;
  return <Navigate to="/projects" replace />;
}
