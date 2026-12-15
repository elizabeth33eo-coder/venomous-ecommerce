import { apiFetch } from "@/lib/api";
import { createCategoryAction } from "@/app/actions/categories/createCategoryAction";
import { updateCategoryAction } from "@/app/actions/categories/updateCategoryAction";
import { deleteCategoryAction } from "@/app/actions/categories/deleteCategoryAction";

interface Category {
  id: string;
  name: string;
  slug: string;
}

export default async function AdminCategoriesPage() {
  const categories = await apiFetch<Category[]>("/api/categories");

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">
        Gestión de Categorías
      </h1>

      {/* Formulario crear categoría */}
      <form
        action={createCategoryAction}
        className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 mb-8 flex flex-col sm:flex-row gap-3"
      >
        <input
          type="text"
          name="name"
          required
          placeholder="Nombre de la nueva categoría (ej: Arnés)"
          className="flex-1 bg-zinc-950 border border-zinc-700 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-zinc-500"
        />
        <button
          type="submit"
          className="bg-white text-zinc-950 font-semibold px-5 py-2 rounded-lg text-sm hover:bg-zinc-200 transition cursor-pointer"
        >
          + Crear categoría
        </button>
      </form>

      {/* Listado de categorías */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
        {categories.length === 0 ? (
          <p className="p-6 text-sm text-zinc-400">
            No hay categorías cargadas todavía.
          </p>
        ) : (
          <ul className="divide-y divide-zinc-800">
            {categories.map((cat) => (
              <li
                key={cat.id}
                className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                {/* Formulario inline para editar */}
                <form
                  action={updateCategoryAction}
                  className="flex-1 flex items-center gap-2"
                >
                  <input type="hidden" name="id" value={cat.id} />
                  <input
                    type="text"
                    name="name"
                    defaultValue={cat.name}
                    required
                    className="bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-1.5 text-sm text-white flex-1 max-w-xs"
                  />
                  <button
                    type="submit"
                    className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-medium text-white transition cursor-pointer"
                  >
                    Guardar
                  </button>
                </form>

                {/* Formulario para eliminar */}
                <form action={deleteCategoryAction}>
                  <input type="hidden" name="id" value={cat.id} />
                  <button
                    type="submit"
                    className="px-3 py-1.5 rounded-lg bg-red-950/60 hover:bg-red-900/80 border border-red-900 text-xs font-medium text-red-300 transition cursor-pointer"
                  >
                    Eliminar
                  </button>
                </form>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
