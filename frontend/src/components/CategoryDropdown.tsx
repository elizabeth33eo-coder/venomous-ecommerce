"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";

export interface Category {
  id: string;
  name: string;
  slug: string;
}

interface CategoryDropdownProps {
  categories: Category[];
}

export default function CategoryDropdown({ categories }: CategoryDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex items-center gap-1.5 text-sm transition hover:text-white/70"
        aria-expanded={isOpen}
      >
        <span>Productos</span>
        <svg
          className={`h-3.5 w-3.5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute left-0 z-50 mt-4 w-56 border border-white/15 bg-black py-1 shadow-xl">
          <Link
            href="/productos"
            onClick={() => setIsOpen(false)}
            className="block border-b border-white/15 px-4 py-2.5 text-sm font-medium transition hover:bg-white hover:text-black"
          >
            Todos los productos
          </Link>

          {categories.length === 0 ? (
            <p className="px-4 py-2.5 text-xs text-white/50">Sin categorías</p>
          ) : (
            categories.map((category) => (
              <Link
                key={category.id}
                href={`/productos?categoryId=${category.id}`}
                onClick={() => setIsOpen(false)}
                className="block px-4 py-2.5 text-sm text-white/80 transition hover:bg-white hover:text-black"
              >
                {category.name}
              </Link>
            ))
          )}
        </div>
      )}
    </div>
  );
}
