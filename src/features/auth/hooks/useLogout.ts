import { useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { logout } from "../api/logout";
import DeleteCookies from "../../../layout/utils/DeleteCookies";

export function useLogout() {
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    if (isLoggingOut) return;
    setIsLoggingOut(true);

    try {
      await logout();
      DeleteCookies();
      navigate("/login", { replace: true });
    } catch {
      toast.error("Logout failed, please try again.");
      setIsLoggingOut(false);
    }
  };

  return { handleLogout, isLoggingOut };
}
