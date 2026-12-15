"use client";

import Link from "next/link";
import ProductImage from "@/components/ProductImage";
import { useCart } from "@/components/CartContext";

export default function CartPage() {
  const {
    items,
    removeFromCart,
    updateQuantity,
    clearCart,
  } = useCart();

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-6 py-16">

      <h1 className="mb-12 text-4xl font-bold tracking-widest">
        TU CARRITO
      </h1>

      {items.length === 0 ? (
        <div className="py-20 text-center">
          <p className="text-gray-400">
            Tu carrito está vacío.
          </p>

          <Link
            href="/productos"
            className="mt-8 inline-block border border-white px-8 py-3 hover:bg-white hover:text-black"
          >
            EXPLORAR PRODUCTOS
          </Link>
        </div>
      ) : (
        <div className="space-y-8">

          {items.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between gap-6 border-b border-white/20 pb-6 sm:flex-row sm:items-center"
            >
              <div className="flex items-center gap-5">
  <div className="h-24 w-24 shrink-0 overflow-hidden bg-neutral-900">
    <ProductImage
      src={item.image}
      alt={item.name}
      className="h-full w-full object-cover"
    />
  </div>

  <div>
    <h2 className="text-lg font-semibold tracking-wide">
      {item.name}
    </h2>

    <p className="mt-2 text-sm text-gray-400">
      ${item.price.toLocaleString("es-AR")}
    </p>
  </div>
</div>

              <div className="flex flex-wrap items-center gap-4">

                <button
                  onClick={() =>
                    updateQuantity(item.id, item.quantity - 1)
                  }
                  className="border border-white/30 px-3 py-2"
                  aria-label={`Disminuir cantidad de ${item.name}`}
                >
                  -
                </button>

                <span>{item.quantity}</span>

                <button
                  onClick={() =>
                    updateQuantity(item.id, item.quantity + 1)
                  }
                  className="border border-white/30 px-3 py-2"
                  aria-label={`Aumentar cantidad de ${item.name}`}
                >
                  +
                </button>

                <p className="min-w-28 text-right">
                  ${(item.price * item.quantity).toLocaleString("es-AR")}
                </p>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-sm text-red-400 hover:text-red-300"
                >
                  Eliminar
                </button>

              </div>
            </article>
          ))}

          <div className="flex justify-between border-t border-white/30 pt-8">
            <h2 className="text-xl font-bold">TOTAL</h2>

            <p className="text-xl font-bold">
              ${total.toLocaleString("es-AR")}
            </p>
          </div>

          <div className="flex flex-wrap gap-4">

            <button
              onClick={clearCart}
              className="border border-red-400 px-8 py-3 text-red-400 hover:bg-red-400 hover:text-black"
            >
              VACIAR CARRITO
            </button>

            <Link
              href="/productos"
              className="border border-white px-8 py-3 hover:bg-white hover:text-black"
            >
              SEGUIR COMPRANDO
            </Link>

          </div>

        </div>
      )}

    </main>
  );
}
