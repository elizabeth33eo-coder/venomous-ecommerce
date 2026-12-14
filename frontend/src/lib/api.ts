
const API_URL = process.env.API_URL;

export async function apiFetch(
  path: string,
  options: RequestInit = {}
): Promise<Response> {
  if (!API_URL) {
    throw new Error("Falta configurar API_URL en .env.local");
  }

  const baseUrl = API_URL.replace(/\/$/, "");
  const endpoint = `${baseUrl}${path}`;

  return fetch(endpoint, {
    cache: "no-store",
    ...options,
  });
}
