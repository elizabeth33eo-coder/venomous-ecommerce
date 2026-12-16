import { cookies } from "next/headers";

const BASE_URL = process.env.API_URL ?? "http://localhost:3000/api";

export async function apiFetch<T = any>(
  endpoint: string,
  methodOrOptions?: "GET" | "POST" | "PUT" | "DELETE" | RequestInit,
  body?: any
): Promise<T> {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  // Asegura que el endpoint empiece con /api
  const path = endpoint.startsWith("/api") ? endpoint.slice(4) : endpoint;

  // Detecta si usaste la forma vieja ("POST", body) o la nueva ({ method, headers, body })
  const isOldSignature = typeof methodOrOptions === "string";

  const options: RequestInit = isOldSignature
    ? {
        method: methodOrOptions,
        body: body ? JSON.stringify(body) : undefined,
      }
    : methodOrOptions || {};

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers as Record<string, string>),
  };

  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers,
    cache: options.cache || "no-store",
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    throw new Error(
      errorData?.error?.message || `Error ${res.status} en la API`
    );
  }

  // Maneja el DELETE vacío (status 204)
  if (res.status === 204) return null as T;

  return res.json();
}
