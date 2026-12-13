"use server";

import type { AuthFormState } from "@/types/auth";
import { validarLogin } from "@/lib/validaciones";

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

  return {
    message: "Los datos son válidos. Falta conectar el servicio de autenticación.",
  };
}