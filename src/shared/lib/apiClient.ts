const Base_URL = import.meta.env.VITE_SUPABASE_URL;
const apiKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export async function apiClient(
  endpoint: string,
  method = "GET",
  body?: unknown,
) {
  const response = await fetch(`${Base_URL}${endpoint}`, {
    method,
    headers: { "Content-Type": "application/json", apikey: apiKey },
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || data.msg || "Something Went Wrong");
  }

  return data;
}
