"use client";

import { useCart } from "./CartContext";
import Link from "next/link";
import ProductImage from "./ProductImage";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
}

export default function ProductCard({
  id,
  name,
  price,
  image,
}: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <article className="group">
      <Link href={`/productos/${id}`}>
        <div className="aspect-square overflow-hidden bg-neutral-900">
          <ProductImage
            src={image}
            alt={name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </div>

        <div className="mt-4 flex justify-between gap-3">
          <h3 className="text-sm font-medium">{name}</h3>

          <p className="text-sm text-gray-400">
            ${price.toLocaleString("es-AR")}
          </p>
        </div>
      </Link>

      <button
        type="button"
        onClick={() =>
          addToCart({
            id,
            name,
            priceInCents: Math.round(price * 100),
            price,
            image,
          })
        }
        className="mt-4 w-full border border-white py-3 text-sm transition hover:bg-white hover:text-black"
      >
        Agregar al carrito
      </button>
    </article>
  );
}
