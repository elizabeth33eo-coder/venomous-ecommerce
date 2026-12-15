
"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { AuthFormState } from "@/types/auth";
import { validarLogin } from "@/lib/validaciones";
import { apiFetch } from "@/lib/api";

export async function iniciarSesion(
  _prevState: AuthFormState,
  formData: FormData
): Promise<AuthFormState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  const errors = validarLogin(email, password);

  if (Object.keys(errors ?? {}).length > 0) {
    return {
      message: "Revisá los datos ingresados.",
      errors,
    };
  }

  let response: Response;

  try {
    response = await apiFetch("/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });
  } catch {
    return {
      message: "No se pudo conectar con el servidor. Intentá nuevamente.",
    };
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    return {
      message:
        data?.error?.message ?? "No se pudo iniciar sesión. Revisá tus datos.",
    };
  }

  if (!data?.token) {
    return {
      message: "El servidor no devolvió un token válido.",
    };
  }

  const cookieStore = await cookies();

  cookieStore.set("token", data.token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24,
  });

  redirect("/mi-cuenta");
}
