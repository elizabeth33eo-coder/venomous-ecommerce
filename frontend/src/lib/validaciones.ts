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
  name: string,
  email: string,
  password: string,
  confirmPassword: string
): AuthFormState["errors"] {
  const errors: AuthFormState["errors"] = {};

  if (!name.trim()) {
    errors.name = "El nombre es obligatorio.";
  }

  if (!email.trim()) {
    errors.email = "El correo electrónico es obligatorio.";
  } else if (!validarEmail(email)) {
    errors.email = "Ingresá un correo electrónico válido.";
  }

 if (!password) {
  errors.password = "La contraseña es obligatoria.";
} else if (password.length < 8) {
  errors.password = "La contraseña debe tener al menos 8 caracteres.";
} else if (!/[A-Za-z]/.test(password) || !/[0-9]/.test(password)) {
  errors.password = "Debe incluir al menos una letra y un número.";
}

  if (!confirmPassword) {
    errors.confirmPassword = "Confirmá tu contraseña.";
  } else if (password !== confirmPassword) {
    errors.confirmPassword = "Las contraseñas no coinciden.";
  }

  return errors;
}