import { Suspense } from "react";
import CatalogGrid from "@/components/CatalogGrid";

export const instant = false;

interface ProductosPageProps {
  searchParams: Promise<{ categoryId?: string; q?: string }>;
}

async function FilteredCatalog({
  searchParams,
}: {
  searchParams: Promise<{ categoryId?: string; q?: string }>;
}) {
  const { categoryId, q } = await searchParams;

  return (
    <Suspense
      key={`${categoryId ?? "all"}-${q ?? ""}`}
      fallback={
        <p className="px-6 py-16 text-center text-gray-400">
          Cargando productos...
        </p>
      }
    >
      <CatalogGrid categoryId={categoryId} q={q} />
    </Suspense>
  );
}

export default function ProductosPage({ searchParams }: ProductosPageProps) {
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

      <Suspense
        fallback={
          <p className="px-6 py-16 text-center text-gray-400">
            Cargando productos...
          </p>
        }
      >
        <FilteredCatalog searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
