"use client";

import { useCart } from "./CartContext";
import type { Product } from "@/lib/products";

export default function AddToCartButton({ product }: { product: Product }) {
  const { addToCart } = useCart();

  const handleAdd = () => {
    addToCart({
      id: product.id,
      name: product.name,
      priceInCents: product.priceInCents,
      price: product.priceInCents,
      image: product.images?.[0],
    });
  };

  return (
    <button
      type="button"
      onClick={handleAdd}
      className="mt-10 w-full border border-white px-8 py-4 text-sm tracking-wider transition hover:bg-white hover:text-black"
    >
      AGREGAR AL CARRITO
    </button>
  );
}
