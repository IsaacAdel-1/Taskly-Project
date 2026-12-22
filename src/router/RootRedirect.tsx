import { Navigate } from "react-router";

export default function RootRedirect() {
  const hash = window.location.hash;
  const params = new URLSearchParams(hash.slice(1));
  const type = params.get("type");

  if (type === "recovery")
    return <Navigate to={`/reset-password${hash}`} replace />;

  return <Navigate to="/projects" replace />;
}
