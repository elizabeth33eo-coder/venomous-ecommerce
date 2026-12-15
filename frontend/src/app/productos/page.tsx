import CatalogGrid from "@/components/CatalogGrid";

export default function ProductosPage() {
  return (
    <main className="min-h-screen">
      <div className="px-6 py-16 text-center">
        <h1 className="text-4xl font-bold tracking-widest">
          NUESTRA COLECCIÓN
        </h1>

        <p className="mt-4 text-sm text-gray-400">
          Descubrí todos nuestros productos.
        </p>
      </div>

      <CatalogGrid />
    </main>
  );
}