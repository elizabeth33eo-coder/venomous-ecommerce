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
          <label htmlFor="name">Nombre completo</label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-invalid={!!state.errors?.name}
            aria-describedby="name-error"
          />
          {state.errors?.name && (
            <p id="name-error" role="alert">
              {state.errors.name}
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