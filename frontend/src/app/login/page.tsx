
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
    <main className="flex min-h-screen items-center justify-center bg-black px-4 py-10 text-white">
      <section className="w-full max-w-md space-y-6 rounded-lg border border-white/20 p-8">
        <div className="space-y-2 text-center">
          <h1 className="text-3xl font-bold">Iniciar sesión</h1>
          <p>Accedé a tu cuenta de Venomous.</p>
        </div>

        <form action={formAction} className="space-y-5">
          <div className="space-y-2">
            <label htmlFor="email">Correo electrónico</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              aria-invalid={!!state.errors?.email}
              aria-describedby="email-error"
              className="w-full rounded border border-white/30 bg-transparent p-3 text-white"
            />
            {state.errors?.email && (
              <p id="email-error" role="alert">
                {state.errors.email}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="password">Contraseña</label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              aria-invalid={!!state.errors?.password}
              aria-describedby="password-error"
              className="w-full rounded border border-white/30 bg-transparent p-3 text-white"
            />
            {state.errors?.password && (
              <p id="password-error" role="alert">
                {state.errors.password}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={pending}
            className="w-full rounded bg-white p-3 font-semibold text-black disabled:opacity-50"
          >
            {pending ? "Ingresando..." : "Iniciar sesión"}
          </button>

          {state.message && <p role="status">{state.message}</p>}
        </form>

        <p className="text-center">
          ¿Todavía no tenés cuenta?{" "}
          <Link href="/registro" className="underline">
            Crear cuenta
          </Link>
        </p>
      </section>
    </main>
  );
}
