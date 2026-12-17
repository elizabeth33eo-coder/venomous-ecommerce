import { Suspense } from "react";
import Link from "next/link";
import CategoryDropdown, { Category } from "./CategoryDropdown";
import CartButton from "./CartButton";

const BASE_URL = process.env.API_URL ?? "http://localhost:3000/api";

async function CategoriesMenu() {
  let categories: Category[] = [];

  try {
    const res = await fetch(`${BASE_URL}/categories`, {
      cache: "no-store",
    });
    if (res.ok) {
      categories = await res.json();
    }
  } catch (error) {
    console.error("Error al cargar categorías en Navbar:", error);
  }

  return <CategoryDropdown categories={categories} />;
}

export default function Navbar() {
  return (
    <header className="w-full border-b border-white/15 bg-black">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <Link href="/" className="text-2xl font-black tracking-[0.3em]">
          VENOMOUS
        </Link>

        <div className="hidden items-center gap-10 text-sm md:flex">
          <Link href="/" className="transition hover:text-white/70">
            Inicio
          </Link>

          <Suspense fallback={<span className="text-sm text-white/60">Productos</span>}>
            <CategoriesMenu />
          </Suspense>

          <Link href="/mi-cuenta" className="transition hover:text-white/70">
            Mi cuenta
          </Link>
        </div>

        <CartButton />
      </nav>
    </header>
  );
}
