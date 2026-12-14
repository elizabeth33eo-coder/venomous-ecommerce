"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/components/CartContext";
import {
  formatPrice,
  getProduct,
  getProductErrorMessage,
  Product,
} from "@/lib/products";

export default function ProductDetailPage() {
  const params = useParams<{ id: string }>();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    getProduct(params.id)
      .then((item) => {
        if (active) setProduct(item);
      })
      .catch((loadError: unknown) => {
        if (active) setError(getProductErrorMessage(loadError));
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [params.id]);

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center px-6 text-gray-400" role="status">
        Cargando producto...
      </main>
    );
  }

  if (error || !product) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-black px-6 text-center">
        <h1 className="text-4xl font-bold">
          {error ? "NO SE PUDO CARGAR EL PRODUCTO" : "PRODUCTO NO ENCONTRADO"}
        </h1>
        {error && <p role="alert" className="mt-4 text-red-400">{error}</p>}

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
        <img
          src={product.images[0] ?? "https://placehold.co/600x600/111111/FFFFFF?text=VENOMOUS"}
          alt={product.name}
          className="h-full w-full object-cover"
        />
      </div>

      <div>
        <p className="mb-4 text-xs tracking-[0.4em] text-gray-500">
          VENOMOUS COLLECTION
        </p>

        <h1 className="text-4xl font-bold tracking-wider">
          {product.name}
        </h1>

        <p className="mt-6 text-2xl">{formatPrice(product.priceInCents)}</p>

        <p className="mt-8 leading-8 text-gray-400">
          {product.description}
        </p>

        <button
          disabled={product.stock === 0}
          onClick={() =>
            addToCart({
              id: product.id,
              name: product.name,
              priceInCents: product.priceInCents,
              image: product.images[0],
            })
          }
          className="mt-10 w-full border border-white px-8 py-4 text-sm tracking-widest transition hover:bg-white hover:text-black disabled:cursor-not-allowed disabled:opacity-50"
        >
          {product.stock === 0 ? "SIN STOCK" : "AGREGAR AL CARRITO"}
        </button>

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