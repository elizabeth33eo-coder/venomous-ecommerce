
"use client";

import Link from "next/link";
import { useActionState } from "react";
import { registrarUsuario } from "./actions";
import type { AuthFormState } from "@/types/auth";

const initialState: AuthFormState = {
  message: "",
};

export default function RegistroPage() {
  const [state, formAction, pending] = useActionState(
    registrarUsuario,
    initialState
  );

  return (
    <main>
      <h1>Crear cuenta</h1>
      <p>Registrate para comenzar a comprar en Venomous.</p>

      <form action={formAction}>
        <div>
          <label htmlFor="firstName">Nombre</label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            autoComplete="given-name"
            required
            aria-invalid={!!state.errors?.firstName}
            aria-describedby="firstName-error"
          />
          {state.errors?.firstName && (
            <p id="firstName-error" role="alert">
              {state.errors.firstName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="lastName">Apellido</label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            autoComplete="family-name"
            required
            aria-invalid={!!state.errors?.lastName}
            aria-describedby="lastName-error"
          />
          {state.errors?.lastName && (
            <p id="lastName-error" role="alert">
              {state.errors.lastName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email">Correo electrónico</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={!!state.errors?.email}
            aria-describedby="email-error"
          />
          {state.errors?.email && (
            <p id="email-error" role="alert">
              {state.errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="password">Contraseña</label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            required
            aria-invalid={!!state.errors?.password}
            aria-describedby="password-error"
          />
          {state.errors?.password && (
            <p id="password-error" role="alert">
              {state.errors.password}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="confirmPassword">Confirmar contraseña</label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            required
            aria-invalid={!!state.errors?.confirmPassword}
            aria-describedby="confirmPassword-error"
          />
          {state.errors?.confirmPassword && (
            <p id="confirmPassword-error" role="alert">
              {state.errors.confirmPassword}
            </p>
          )}
        </div>

        <button type="submit" disabled={pending}>
          {pending ? "Registrando..." : "Crear cuenta"}
        </button>

        {state.message && <p role="status">{state.message}</p>}
      </form>

      <p>
        ¿Ya tenés cuenta? <Link href="/login">Iniciar sesión</Link>
      </p>
    </main>
  );
}
