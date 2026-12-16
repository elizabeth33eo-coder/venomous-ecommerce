"use client";

import Link from "next/link";
import { useCart } from "./CartContext";

export default function CartButton() {
  const { count } = useCart();

  return (
    <Link
      href="/carrito"
      className="border border-white px-5 py-2 text-sm transition hover:bg-white hover:text-black"
      aria-label={`Carrito con ${count} productos`}
    >
      Carrito ({count})
    </Link>
  );
}
