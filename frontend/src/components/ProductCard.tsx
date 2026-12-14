"use client";

import { useCart } from "./CartContext";
import Link from "next/link";
import { formatPrice, Product } from "@/lib/products";

export default function ProductCard({
  id,
  name,
  priceInCents,
  images,
  stock,
}: Product) {
  const { addToCart } = useCart();
  const image = images[0] ?? "https://placehold.co/600x600/111111/FFFFFF?text=VENOMOUS";

  return (
    <article className="group">

      <Link href={`/productos/${id}`}>
        <div className="aspect-square overflow-hidden bg-neutral-900">
          <img
            src={image}
            alt={name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </div>

        <div className="mt-4 flex justify-between gap-3">
          <h3 className="text-sm font-medium">{name}</h3>

          <p className="text-sm text-gray-400">
            {formatPrice(priceInCents)}
          </p>
        </div>
      </Link>

      <button
        type="button"
        disabled={stock === 0}
        onClick={() => addToCart({ id, name, priceInCents, image })}
        className="mt-4 w-full border border-white py-3 text-sm transition hover:bg-white hover:text-black"
      >
        {stock === 0 ? "Sin stock" : "Agregar al carrito"}
      </button>

    </article>
  );
}