import { apiClient } from "../../../shared/lib/apiClient";

export async function logout() {
  return apiClient("/auth/v1/logout", "POST");
}
