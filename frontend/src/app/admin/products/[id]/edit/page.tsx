import Link from "next/link";
import { apiFetch } from "@/lib/api";
import { updateProductAction } from "@/app/actions/products/updateProductAction";

export const instant = false;

interface Product {
  id: string;
  name: string;
  description: string;
  priceInCents: number;
  stock: number;
  categoryId: string;
  images: string[];
  isActive: boolean;
}

interface Category {
  id: string;
  name: string;
}

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [product, categories] = await Promise.all([
    apiFetch<Product>(`/api/products/${id}`),
    apiFetch<Category[]>("/api/categories"),
  ]);

  return (
    <div className="max-w-xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">Editar Producto</h1>
        <Link
          href="/admin/products"
          className="text-sm text-zinc-400 hover:text-white"
        >
          Cancelar
        </Link>
      </div>

      <form
        action={updateProductAction}
        className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 space-y-4"
      >
        <input type="hidden" name="id" value={product.id} />

        <div>
          <label className="block text-sm text-zinc-300 mb-1">Nombre *</label>
          <input
            type="text"
            name="name"
            defaultValue={product.name}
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
            defaultValue={product.description}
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
              defaultValue={(product.priceInCents / 100).toFixed(2)}
              required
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
              defaultValue={product.stock}
              required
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
            defaultValue={product.categoryId}
            required
            className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white"
          >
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
            defaultValue={product.images?.[0] || ""}
            placeholder="https://..."
            className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white"
          />
        </div>

        <label className="flex items-center gap-2 text-sm text-zinc-300 pt-1">
          <input
            type="checkbox"
            name="isActive"
            defaultChecked={product.isActive}
            className="rounded border-zinc-700 bg-zinc-950"
          />
          Producto activo (visible en la tienda)
        </label>

        <button
          type="submit"
          className="w-full bg-white text-zinc-950 font-semibold py-2.5 rounded-lg text-sm hover:bg-zinc-200 transition cursor-pointer mt-2"
        >
          Actualizar producto
        </button>
      </form>
    </div>
  );
}
