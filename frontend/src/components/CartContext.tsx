"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  ReactNode,
} from "react";

export interface CartItem {
  id: string;
  name: string;
  priceInCents: number;
  price?: number;
  image?: string;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  count: number;
  addToCart: (product: Omit<CartItem, "quantity">) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
}

const CART_STORAGE_KEY = "venomous-cart";
const CART_HYDRATE_EVENT = "venomous-cart-hydrate";

const CartContext = createContext<CartContextType | undefined>(undefined);

function parseCartFromStorage(): CartItem[] {
  if (typeof window === "undefined") return [];

  try {
    const savedCart = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!savedCart) return [];

    const parsedCart: unknown = JSON.parse(savedCart);
    if (!Array.isArray(parsedCart)) return [];

    const normalized: CartItem[] = [];

    for (const rawItem of parsedCart) {
      if (rawItem === null || typeof rawItem !== "object") continue;

      const item = rawItem as Record<string, unknown>;
      const rawCents =
        typeof item.priceInCents === "number"
          ? item.priceInCents
          : typeof item.price === "number"
            ? item.price
            : NaN;

      const resolvedPrice =
        typeof item.price === "number" && Number.isFinite(item.price)
          ? item.price
          : Number.isFinite(rawCents)
            ? rawCents
            : NaN;

      const id = typeof item.id === "string" ? item.id : "";
      const name = typeof item.name === "string" ? item.name : "";
      const image = typeof item.image === "string" ? item.image : undefined;
      const quantity = typeof item.quantity === "number" ? item.quantity : 0;

      if (
        id.length > 0 &&
        name.length > 0 &&
        Number.isFinite(rawCents) &&
        Number.isFinite(resolvedPrice) &&
        Number.isInteger(quantity) &&
        quantity > 0
      ) {
        normalized.push({
          id,
          name,
          priceInCents: rawCents,
          price: resolvedPrice,
          image,
          quantity,
        });
      }
    }

    return normalized;
  } catch (error) {
    console.error("Error al recuperar el carrito:", error);
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Recuperar el carrito guardado desde un callback de evento en el cliente
  useEffect(() => {
    const handleHydrate = () => {
      const validCart = parseCartFromStorage();
      setItems(validCart);
      setHydrated(true);
    };

    window.addEventListener(CART_HYDRATE_EVENT, handleHydrate, { once: true });
    window.dispatchEvent(new Event(CART_HYDRATE_EVENT));

    return () => {
      window.removeEventListener(CART_HYDRATE_EVENT, handleHydrate);
    };
  }, []);

  // Guardar los cambios del carrito
  useEffect(() => {
    if (!hydrated) return;

    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch (error) {
      console.error("Error al guardar el carrito:", error);
    }
  }, [items, hydrated]);

  const addToCart = useCallback((product: Omit<CartItem, "quantity">) => {
    const normalizedPriceInCents =
      typeof product.priceInCents === "number"
        ? product.priceInCents
        : (product.price ?? 0);

    setItems((currentItems) => {
      const existing = currentItems.find((item) => item.id === product.id);

      if (existing) {
        return currentItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [
        ...currentItems,
        {
          ...product,
          priceInCents: normalizedPriceInCents,
          price: product.price ?? normalizedPriceInCents,
          quantity: 1,
        },
      ];
    });
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setItems((currentItems) => currentItems.filter((item) => item.id !== id));
  }, []);

  const updateQuantity = useCallback((id: string, quantity: number) => {
    if (quantity < 1) return;

    setItems((currentItems) =>
      currentItems.map((item) =>
        item.id === id ? { ...item, quantity } : item,
      ),
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const count = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        count,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart debe utilizarse dentro de CartProvider");
  }

  return context;
}
