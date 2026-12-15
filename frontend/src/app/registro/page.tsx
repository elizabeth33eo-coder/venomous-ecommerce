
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
    <main className="flex min-h-screen items-center justify-center bg-black px-4 py-10 text-white">
      <section className="w-full max-w-md space-y-6 rounded-lg border border-white/20 p-8">
        <div className="space-y-2 text-center">
          <h1 className="text-3xl font-bold">Crear cuenta</h1>
          <p>Registrate para comenzar a comprar en Venomous.</p>
        </div>

        <form action={formAction} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="firstName">Nombre</label>
            <input
              id="firstName"
              name="firstName"
              type="text"
              autoComplete="given-name"
              required
              aria-invalid={!!state.errors?.firstName}
              aria-describedby="firstName-error"
              className="w-full rounded border border-white/30 bg-transparent p-3 text-white"
            />
            {state.errors?.firstName && (
              <p id="firstName-error" role="alert">
                {state.errors.firstName}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="lastName">Apellido</label>
            <input
              id="lastName"
              name="lastName"
              type="text"
              autoComplete="family-name"
              required
              aria-invalid={!!state.errors?.lastName}
              aria-describedby="lastName-error"
              className="w-full rounded border border-white/30 bg-transparent p-3 text-white"
            />
            {state.errors?.lastName && (
              <p id="lastName-error" role="alert">
                {state.errors.lastName}
              </p>
            )}
          </div>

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
              autoComplete="new-password"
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

          <div className="space-y-2">
            <label htmlFor="confirmPassword">Confirmar contraseña</label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              autoComplete="new-password"
              required
              aria-invalid={!!state.errors?.confirmPassword}
              aria-describedby="confirmPassword-error"
              className="w-full rounded border border-white/30 bg-transparent p-3 text-white"
            />
            {state.errors?.confirmPassword && (
              <p id="confirmPassword-error" role="alert">
                {state.errors.confirmPassword}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={pending}
            className="w-full rounded bg-white p-3 font-semibold text-black disabled:opacity-50"
          >
            {pending ? "Registrando..." : "Crear cuenta"}
          </button>

          {state.message && <p role="status">{state.message}</p>}
        </form>

        <p className="text-center">
          ¿Ya tenés cuenta?{" "}
          <Link href="/login" className="underline">
            Iniciar sesión
          </Link>
        </p>
      </section>
    </main>
  );
}
