export function getSession() {
  const expiresAt = localStorage.getItem("session_expires_at");
  if (expiresAt && Date.now() > Number(expiresAt)) {
    localStorage.removeItem("session_expires_at");
    localStorage.removeItem("user");
  }

  const user = localStorage.getItem("user") ?? sessionStorage.getItem("user");
  return user ? JSON.parse(user) : null;
}
