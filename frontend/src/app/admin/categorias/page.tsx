import { apiFetch } from "@/lib/api";
import { Category } from "@/lib/types";
import Link from "next/link";

export default async function AdminCategoriesPage() {
  const categories = await apiFetch<Category[]>("/categories");

  return (
    <main className="p-6">
      <h1 className="text-3xl mb-6">Administrar categorías</h1>

      <Link href="/admin/categorias/create" className="border px-4 py-2 mb-6 inline-block">
        Crear categoría
      </Link>

      <ul className="mt-6 space-y-4">
        {categories.map((c) => (
          <li key={c.id} className="border p-4 flex justify-between">
            <span>{c.name}</span>
            <Link href={`/admin/categorias/${c.id}`} className="text-blue-400">
              Editar
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}