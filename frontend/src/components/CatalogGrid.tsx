import ProductGrid from "./ProductGrid";
import { listProducts } from "@/lib/catalog";

export default async function CatalogGrid() {
  let products;
  try {
    products = await listProducts();
  } catch {
    return (
      <p role="alert" className="px-6 py-16 text-center text-gray-400">
        No se pudieron cargar los productos. Intentá nuevamente más tarde.
      </p>
    );
  }
  return <ProductGrid products={products} />;
}
