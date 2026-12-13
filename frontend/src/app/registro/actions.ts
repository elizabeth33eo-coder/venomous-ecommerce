"use server";

import type { AuthFormState } from "@/types/auth";
import { validarRegistro } from "@/lib/validaciones";

export async function registrarUsuario(
  _prevState: AuthFormState,
  formData: FormData
): Promise<AuthFormState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const confirmPassword = String(
    formData.get("confirmPassword") ?? ""
  );

  const errors = validarRegistro(
    name,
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

  return {
    message: "Los datos son válidos. Falta conectar el servicio de registro.",
  };
}