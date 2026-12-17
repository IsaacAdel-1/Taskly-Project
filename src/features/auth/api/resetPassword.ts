import { apiClient } from "../../../shared/lib/apiClient";
const Redirect_URL = `${window.location.origin}/reset-password`;
export function resetPassword(email: string) {
  return apiClient(`/auth/v1/recover?redirect_to=${Redirect_URL}`, "POST", {
    email,
  });
}
