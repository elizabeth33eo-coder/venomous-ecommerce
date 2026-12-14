
import type { AuthFormState } from "@/types/auth";

function validarEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validarLogin(
  email: string,
  password: string
): AuthFormState["errors"] {
  const errors: AuthFormState["errors"] = {};

  if (!email.trim()) {
    errors.email = "El correo electrónico es obligatorio.";
  } else if (!validarEmail(email)) {
    errors.email = "Ingresá un correo electrónico válido.";
  }

  if (!password) {
    errors.password = "La contraseña es obligatoria.";
  }

  return errors;
}

export function validarRegistro(
  firstName: string,
  lastName: string,
  email: string,
  password: string,
  confirmPassword: string
): AuthFormState["errors"] {
  const errors: AuthFormState["errors"] = {};

  if (!firstName.trim()) {
    errors.firstName = "El nombre es obligatorio.";
  }

  if (!lastName.trim()) {
    errors.lastName = "El apellido es obligatorio.";
  }

  if (!email.trim()) {
    errors.email = "El correo electrónico es obligatorio.";
  } else if (!validarEmail(email)) {
    errors.email = "Ingresá un correo electrónico válido.";
  }

  if (!password) {
    errors.password = "La contraseña es obligatoria.";
  } else if (password.length < 8 || password.length > 72) {
    errors.password = "La contraseña debe tener entre 8 y 72 caracteres.";
  }

  if (!confirmPassword) {
    errors.confirmPassword = "Confirmá tu contraseña.";
  } else if (password !== confirmPassword) {
    errors.confirmPassword = "Las contraseñas no coinciden.";
  }

  return errors;
}
