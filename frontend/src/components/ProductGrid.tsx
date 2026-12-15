"use client";

import { useState } from "react";
import ProductCard from "./ProductCard";
import type { Product } from "@/lib/catalog";

export default function ProductGrid({ products }: { products: Product[] }) {
  const [search, setSearch] = useState("");

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
        <h2 className="text-2xl font-bold tracking-wider">
          PRODUCTOS
        </h2>

        <input
          type="search"
          placeholder="Buscar productos..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-white/30 bg-black px-5 py-3 text-sm text-white outline-none focus:border-white"
          aria-label="Buscar productos"
        />
      </div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))
        ) : (
          <p className="text-gray-400">
            No se encontraron productos.
          </p>
        )}
      </div>
    </section>
  );
}
