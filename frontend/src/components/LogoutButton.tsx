"use client";

import { useFormStatus } from "react-dom";
import { logoutAction } from "@/app/actions/auth";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="border border-white/30 px-4 py-2 text-sm text-white transition hover:border-white hover:bg-white hover:text-black disabled:cursor-not-allowed disabled:opacity-50"
    >
      {pending ? "Cerrando sesión..." : "Cerrar sesión"}
    </button>
  );
}

export default function LogoutButton() {
  return (
    <form action={logoutAction}>
      <SubmitButton />
    </form>
  );
}
