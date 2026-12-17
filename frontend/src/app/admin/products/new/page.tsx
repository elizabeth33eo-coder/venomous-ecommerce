import Link from "next/link";
import { apiFetch } from "@/lib/api";
import { createProductAction } from "@/app/actions/products/createProductAction";

export const instant = false;

interface Category {
  id: string;
  name: string;
}

export default async function NewProductPage() {
  const categories = await apiFetch<Category[]>("/api/categories");

  return (
    <div className="max-w-xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">Nuevo Producto</h1>
        <Link
          href="/admin/products"
          className="text-sm text-zinc-400 hover:text-white"
        >
          Cancelar
        </Link>
      </div>

      <form
        action={createProductAction}
        className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 space-y-4"
      >
        <div>
          <label className="block text-sm text-zinc-300 mb-1">Nombre *</label>
          <input
            type="text"
            name="name"
            required
            maxLength={120}
            className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white"
          />
        </div>

        <div>
          <label className="block text-sm text-zinc-300 mb-1">
            Descripción *
          </label>
          <textarea
            name="description"
            required
            maxLength={2000}
            rows={3}
            className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-zinc-300 mb-1">
              Precio ($) *
            </label>
            <input
              type="number"
              name="price"
              step="0.01"
              min="0.01"
              required
              placeholder="19.99"
              className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white"
            />
          </div>

          <div>
            <label className="block text-sm text-zinc-300 mb-1">Stock *</label>
            <input
              type="number"
              name="stock"
              min="0"
              step="1"
              required
              placeholder="10"
              className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm text-zinc-300 mb-1">
            Categoría *
          </label>
          <select
            name="categoryId"
            required
            className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white"
          >
            <option value="">Seleccioná una categoría</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm text-zinc-300 mb-1">
            URL de imagen (opcional)
          </label>
          <input
            type="text"
            name="image"
            placeholder="https://..."
            className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-white text-zinc-950 font-semibold py-2.5 rounded-lg text-sm hover:bg-zinc-200 transition cursor-pointer mt-2"
        >
          Guardar producto
        </button>
      </form>
    </div>
  );
}
