"use client";

import Link from "next/link";
import { useActionState } from "react";
import { iniciarSesion } from "./actions";
import type { AuthFormState } from "@/types/auth";

const initialState: AuthFormState = {
  message: "",
};

export default function LoginPage() {
  const [state, formAction, pending] = useActionState(
    iniciarSesion,
    initialState
  );

  return (
    <main>
      <h1>Iniciar sesión</h1>
      <p>Accedé a tu cuenta de Venomous.</p>

      <form action={formAction}>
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
            autoComplete="current-password"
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

        <button type="submit" disabled={pending}>
          {pending ? "Ingresando..." : "Iniciar sesión"}
        </button>

        {state.message && <p role="status">{state.message}</p>}
      </form>

      <p>
        ¿Todavía no tenés cuenta?{" "}
        <Link href="/registro">Crear cuenta</Link>
      </p>
    </main>
  );
}