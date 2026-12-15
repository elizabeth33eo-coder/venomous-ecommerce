
import { cookies } from "next/headers";
import { apiFetch } from "@/lib/api";

export type Usuario = {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: "customer" | "admin";
};

export async function obtenerUsuario(): Promise<Usuario | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return null;
  }

  try {
    const response = await apiFetch("/api/auth/me", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
  return null;
}

    return (await response.json()) as Usuario;
  } catch {
    return null;
  }
}

export async function tieneSesion(): Promise<boolean> {
  const usuario = await obtenerUsuario();
  return usuario !== null;
}
