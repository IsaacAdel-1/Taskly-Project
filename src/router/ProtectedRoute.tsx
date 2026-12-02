import { Navigate, Outlet } from "react-router";
import { getSession } from "../features/auth/lib/session";

export default function ProtectedRoute() {
  const user = getSession();

  if (!user) return <Navigate to="/login" replace />;
  return <Outlet />;
}
