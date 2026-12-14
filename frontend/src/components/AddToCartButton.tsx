"use client";

import { useCart } from "./CartContext";
import type { Product } from "@/lib/catalog";

export default function AddToCartButton({ product }: { product: Product }) {
  const { addToCart } = useCart();
  return (
    <button
      onClick={() => addToCart(product)}
      className="mt-10 w-full border border-white px-8 py-4 text-sm tracking-widest transition hover:bg-white hover:text-black"
    >
      AGREGAR AL CARRITO
    </button>
  );
}
