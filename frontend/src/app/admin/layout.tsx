import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { apiFetch } from "@/lib/api";
import LogoutButton from "@/components/LogoutButton";

export const instant = false;

interface UserMe {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: "customer" | "admin";
}

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    redirect("/login");
  }

  let user: UserMe | null = null;
  try {
    user = await apiFetch<UserMe>("/api/auth/me");
  } catch {
    redirect("/login");
  }

  if (!user || user.role !== "admin") {
    redirect("/");
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col md:flex-row">
      {/* Barra lateral */}
      <aside className="w-full md:w-64 bg-zinc-900 border-b md:border-b-0 md:border-r border-zinc-800 p-6 flex flex-col justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-white mb-1">
            Panel Admin
          </h2>
          <p className="text-xs text-zinc-400 mb-6">
            Hola, {user.firstName}
          </p>

          <nav className="flex flex-col gap-2">
            <Link
              href="/admin"
              className="px-3 py-2 rounded-lg text-sm font-medium text-zinc-300 hover:bg-zinc-800 hover:text-white transition"
            >
              Inicio
            </Link>
            <Link
              href="/admin/products"
              className="px-3 py-2 rounded-lg text-sm font-medium text-zinc-300 hover:bg-zinc-800 hover:text-white transition"
            >
              Productos
            </Link>
            <Link
              href="/admin/categories"
              className="px-3 py-2 rounded-lg text-sm font-medium text-zinc-300 hover:bg-zinc-800 hover:text-white transition"
            >
              Categorías
            </Link>
          </nav>
        </div>

        <div className="pt-6 border-t border-zinc-800 mt-6 flex flex-col gap-4">
          <LogoutButton />

          <Link
            href="/"
            className="text-xs text-zinc-400 hover:text-white transition"
          >
            ← Volver a la tienda
          </Link>
        </div>
      </aside>

      {/* Contenido principal */}
      <main className="flex-1 p-6 md:p-10 max-w-6xl">{children}</main>
    </div>
  );
}
