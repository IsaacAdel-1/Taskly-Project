const Base_URL = import.meta.env.VITE_SUPABASE_URL;
const apiKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
export default async function updatePassword({
  token,
  password,
}: {
  token: string;
  password: string;
}) {
  const response = await fetch(`${Base_URL}/auth/v1/user`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      apiKey: apiKey,
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ password: password }),
  });

  if (!response.ok) throw new Error("Error while change password");

  const data = await response.json();

  return data;
}
