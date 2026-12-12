import { getCookie } from "../../features/auth/utils/getFromCookies";

const Base_URL = import.meta.env.VITE_SUPABASE_URL;
const apiKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

// refreshSession Function
async function refreshSession() {
  const refreshToken = getCookie("refresh_token");
  if (!refreshToken) return false;

  const res = await fetch(
    `${Base_URL}/auth/v1/token?grant_type=refresh_token`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: apiKey },
      body: JSON.stringify({ refresh_token: refreshToken }),
    },
  );

  if (!res.ok) return false;
  const data = await res.json();
  const maxAge = getCookie("remember_me") === "1" ? "; max-age=2592000" : "";

  document.cookie = `access_token=${data.access_token}; max-age=${data.expires_in}; path=/`;
  document.cookie = `refresh_token=${data.refresh_token}${maxAge}; path=/`;
  return true;
}

// ____________________ start of apiClient function ____________________
export async function apiClient(
  endpoint: string,
  method = "GET",
  body?: unknown,
) {
  if (!getCookie("access_token") && getCookie("refresh_token")) {
    const refreshed = await refreshSession();
    if (!refreshed) {
      [
        "access_token",
        "refresh_token",
        "user_name",
        "job_title",
        "remember_me",
      ].forEach((name) => (document.cookie = `${name}=; max-age=0; path=/`));
      window.location.href = "/login";
      throw new Error("Session expired");
    }
  }
  const access_token = getCookie("access_token");
  const response = await fetch(`${Base_URL}${endpoint}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      apikey: apiKey,
      ...(access_token && {
        Authorization: `Bearer ${access_token}`,
      }),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await response.text();

  const data = text ? JSON.parse(text) : null;

  if (!response.ok) {
    throw new Error(data.message || data.msg || "Something Went Wrong");
  }

  return data;
}
