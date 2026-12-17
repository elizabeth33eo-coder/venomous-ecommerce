import Link from "next/link";
import { apiFetch } from "@/lib/api";
import { deleteProductAction } from "@/app/actions/products/deleteProductAction";

export const instant = false;

interface Product {
  id: string;
  name: string;
  priceInCents: number;
  stock: number;
  categoryId: string;
  isActive: boolean;
  images: string[];
}

interface ProductsResponse {
  data: Product[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export default async function AdminProductsPage() {
  const response = await apiFetch<ProductsResponse>("/api/products?limit=50");
  const products = response.data || [];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">
          Gestión de Productos
        </h1>
        <Link
          href="/admin/products/new"
          className="bg-white text-zinc-950 font-semibold px-4 py-2 rounded-lg text-sm hover:bg-zinc-200 transition"
        >
          + Nuevo producto
        </Link>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-x-auto">
        {products.length === 0 ? (
          <p className="p-6 text-sm text-zinc-400">
            No hay productos activos en el catálogo.
          </p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="border-b border-zinc-800 text-zinc-400 bg-zinc-950/50">
              <tr>
                <th className="p-4">Producto</th>
                <th className="p-4">Precio</th>
                <th className="p-4">Stock</th>
                <th className="p-4 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-zinc-800/40">
                  <td className="p-4 font-medium text-white">
                    {product.name}
                  </td>
                  <td className="p-4 text-zinc-300">
                    ${(product.priceInCents / 100).toFixed(2)}
                  </td>
                  <td className="p-4 text-zinc-300">{product.stock} u.</td>
                  <td className="p-4 flex items-center justify-end gap-2">
                    <Link
                      href={`/admin/products/${product.id}/edit`}
                      className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-medium text-white transition"
                    >
                      Editar
                    </Link>

                    <form action={deleteProductAction}>
                      <input type="hidden" name="id" value={product.id} />
                      <button
                        type="submit"
                        className="px-3 py-1.5 rounded-lg bg-red-950/60 hover:bg-red-900/80 border border-red-900 text-xs font-medium text-red-300 transition cursor-pointer"
                      >
                        Eliminar
                      </button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
