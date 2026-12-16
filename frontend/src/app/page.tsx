import ProductGrid from "@/components/ProductGrid";
import Link from "next/link";
import { Metal_Mania } from "next/font/google";
import { Suspense } from "react";
import { listProducts } from "@/lib/catalog";

const gothic = Metal_Mania({
  weight: "400",
  subsets: ["latin"],
});

async function HomeProducts() {
  // si el backend no responde, el home igual se muestra (con la lista vacía)
  const products = await listProducts().catch(() => []);
  return <ProductGrid products={products} />;
}

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* HERO SECTION */}

      <section className="relative flex min-h-[540px] flex-col justify-center overflow-hidden border-b border-white/15 px-6 py-24 sm:min-h-[620px] sm:px-12 lg:px-20">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center text-center">
          <h1
            className={`${gothic.className} text-7xl sm:text-8xl lg:text-[110px]`}
          >
            VENOMOUS
          </h1>

          <div className="mt-8 max-w-lg sm:mt-10">
            <p className="mt-5 text-sm leading-7 text-gray-500 sm:text-base">
              Una identidad propia. Descubrí nuestra colección.
            </p>
          </div>

          <Link
            href="/productos"
            className="mt-10 inline-flex items-center gap-5 border border-white/60 px-8 py-4 text-[10px] tracking-[0.3em] transition duration-300 hover:bg-white hover:text-black sm:mt-12 sm:px-10"
          >
            EXPLORAR COLECCIÓN
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* REFERENCIA EDITORIAL */}

        <div className="absolute bottom-8 right-6 hidden sm:block lg:right-12">
          <p className="text-[9px] tracking-[0.35em] text-gray-600">
            VENOMOUS — COLECCIÓN
          </p>
        </div>
      </section>

      {/* PRODUCTOS */}

      <div id="productos" className="scroll-mt-10">
        <Suspense
          fallback={
            <p className="py-20 text-center text-sm text-gray-500">
              Cargando productos...
            </p>
          }
        >
          <HomeProducts />
        </Suspense>
      </div>
    </main>
  );
}
