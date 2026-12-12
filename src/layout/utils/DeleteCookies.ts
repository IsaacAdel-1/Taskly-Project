export default function DeleteCookies() {
  document.cookie = "user_name=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
  document.cookie = "job_title=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
  document.cookie =
    "access_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
  document.cookie =
    "refresh_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
  window.location.href = "/login";
}
