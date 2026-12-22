import type { LoginResponse } from "../types";

export function setAuthCookies(response: LoginResponse, rememberMe: boolean) {
  const maxAge = rememberMe ? "; max-age=2592000" : "";
  document.cookie = `access_token=${response.access_token}; max-age=${response.expires_in}; path=/`;
  document.cookie = `refresh_token=${response.refresh_token}${maxAge}; path=/`;
  document.cookie = `user_name=${encodeURIComponent(response.user.user_metadata.name)}${maxAge}; path=/`;
  document.cookie = `job_title=${encodeURIComponent(response.user.user_metadata.job_title ?? "")}${maxAge}; path=/`;
}
