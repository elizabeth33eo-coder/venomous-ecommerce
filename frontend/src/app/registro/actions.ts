
"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { AuthFormState } from "@/types/auth";
import { validarRegistro } from "@/lib/validaciones";
import { apiFetch } from "@/lib/api";

export async function registrarUsuario(
  _prevState: AuthFormState,
  formData: FormData
): Promise<AuthFormState> {
  const firstName = String(formData.get("firstName") ?? "").trim();
  const lastName = String(formData.get("lastName") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const confirmPassword = String(
    formData.get("confirmPassword") ?? ""
  );

  const errors = validarRegistro(
    firstName,
    lastName,
    email,
    password,
    confirmPassword
  );

  if (Object.keys(errors ?? {}).length > 0) {
    return {
      message: "Revisá los datos ingresados.",
      errors,
    };
  }

  let response: Response;

  try {
    response = await apiFetch("/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        firstName,
        lastName,
        email,
        password,
      }),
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
        data?.error?.message ?? "No se pudo crear la cuenta. Intentá nuevamente.",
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
