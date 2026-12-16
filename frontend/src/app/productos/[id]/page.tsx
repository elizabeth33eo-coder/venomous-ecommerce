import Link from "next/link";
import { getProduct } from "@/lib/catalog";
import AddToCartButton from "@/components/AddToCartButton";
import ProductImage from "@/components/ProductImage";

export const instant = false;

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-black px-6 text-center">
        <h1 className="text-4xl font-bold">PRODUCTO NO ENCONTRADO</h1>

        <Link
          href="/productos"
          className="mt-8 border border-white px-8 py-3 hover:bg-white hover:text-black"
        >
          VOLVER A PRODUCTOS
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto grid min-h-screen max-w-7xl grid-cols-1 items-center gap-12 px-6 py-16 md:grid-cols-2">
      <div className="overflow-hidden bg-neutral-900">
        <ProductImage
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover"
        />
      </div>

      <div>
        <p className="mb-4 text-xs tracking-[0.4em] text-gray-500">
          VENOMOUS COLLECTION
        </p>

        <h1 className="text-4xl font-bold tracking-wider">{product.name}</h1>

        <p className="mt-6 text-2xl">
          ${product.price.toLocaleString("es-AR")}
        </p>

        <p className="mt-8 leading-8 text-gray-400">{product.description}</p>

        <AddToCartButton
          product={{
            id: product.id,
            name: product.name,
            description: product.description,
            priceInCents: product.price,
            stock: 1,
            images: product.image ? [product.image] : [],
            categoryId: "",
          }}
        />

        <Link
          href="/productos"
          className="mt-6 block text-center text-sm text-gray-500 hover:text-white"
        >
          ← Volver a productos
        </Link>
      </div>
    </main>
  );
}
