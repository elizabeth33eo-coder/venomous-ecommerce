import ProductGrid from "./ProductGrid";
import { listProducts, listFilteredProducts } from "@/lib/catalog";

interface CatalogGridProps {
  categoryId?: string;
  q?: string;
}

export default async function CatalogGrid({
  categoryId,
  q,
}: CatalogGridProps) {
  let products;
  try {
    products =
      categoryId || q
        ? await listFilteredProducts(categoryId, q)
        : await listProducts();
  } catch {
    return (
      <p role="alert" className="px-6 py-16 text-center text-gray-400">
        No se pudieron cargar los productos. Intentá nuevamente más tarde.
      </p>
    );
  }

  if (products.length === 0) {
    return (
      <p className="px-6 py-16 text-center text-gray-400">
        No se encontraron productos para esta categoría.
      </p>
    );
  }

  return <ProductGrid products={products} />;
}
