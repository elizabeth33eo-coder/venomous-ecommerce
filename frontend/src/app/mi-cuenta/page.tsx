
import { redirect } from "next/navigation";
import { obtenerUsuario } from "@/lib/sesion";
import { cerrarSesion } from "./actions";

export default async function MiCuentaPage() {
  const usuario = await obtenerUsuario();

  if (!usuario) {
    redirect("/login");
  }

  return (
    <main>
      <h1>Mi cuenta</h1>

      <h2>
        ¡Hola, {usuario.firstName} {usuario.lastName}!
      </h2>

      <p>Correo electrónico: {usuario.email}</p>

      <p>
        Tipo de cuenta:{" "}
        {usuario.role === "admin" ? "Administrador" : "Cliente"}
      </p>

      <form action={cerrarSesion}>
        <button type="submit">Cerrar sesión</button>
      </form>
    </main>
  );
}
