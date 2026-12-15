import Link from "next/link";

export default function AdminDashboardPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-2">
        Administración de la Tienda
      </h1>
      <p className="text-zinc-400 mb-8">
        Gestioná el catálogo de productos y las categorías del e-commerce.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <Link
          href="/admin/products"
          className="p-6 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-zinc-600 transition"
        >
          <h2 className="text-lg font-semibold text-white mb-1">Productos</h2>
          <p className="text-sm text-zinc-400">
            Crear, editar precios/stock, activar o dar de baja productos.
          </p>
        </Link>

        <Link
          href="/admin/categories"
          className="p-6 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-zinc-600 transition"
        >
          <h2 className="text-lg font-semibold text-white mb-1">Categorías</h2>
          <p className="text-sm text-zinc-400">
            Agregar nuevas categorías o administrar las existentes.
          </p>
        </Link>
      </div>
    </div>
  );
}
