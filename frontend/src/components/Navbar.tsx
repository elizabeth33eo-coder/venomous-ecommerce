"use client";

import Link from "next/link";
import { useCart } from "./CartContext";

export default function Navbar() {
  const { count } = useCart();

  return (
    <header className="w-full border-b border-white/15 bg-black">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">

        <Link href="/" className="text-2xl font-black tracking-[0.3em]">
          VENOMOUS
        </Link>

        <div className="hidden items-center gap-10 text-sm md:flex">
          <Link href="/">Inicio</Link>
          <Link href="/productos">Productos</Link>
          <Link href="/login">Mi cuenta</Link>
        </div>

        <Link
  href="/carrito"
  className="border border-white px-5 py-2 text-sm transition hover:bg-white hover:text-black"
  aria-label={`Carrito con ${count} productos`}
>
  Carrito ({count})
</Link>

      </nav>
    </header>
  );
}