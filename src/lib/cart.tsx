"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { Product } from "@/types";
import { getKalbiotikUnitPrice, KALBIOTIK_PRODUCT_ID } from "@/lib/kalbiotik";

export type CartItem = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category?: string;
  price: number;
  oldPrice?: number;
  image?: string;
  quantity: number;
};

type AddableProduct = Pick<Product, "id" | "slug" | "name" | "brand" | "price" | "oldPrice" | "image"> & {
  category?: string;
};

type CartContextValue = {
  items: CartItem[];
  count: number;
  subtotal: number;
  addItem: (product: AddableProduct, quantity?: number) => void;
  decrementItem: (id: string) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const storageKey = "apotekar-cart";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hasLoadedStorage, setHasLoadedStorage] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const stored = window.localStorage.getItem(storageKey);

    queueMicrotask(() => {
      if (cancelled) return;
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed)) {
            setItems(
              (parsed as CartItem[]).map((item) =>
                item.id === KALBIOTIK_PRODUCT_ID ? { ...item, price: getKalbiotikUnitPrice(item.quantity) } : item
              )
            );
          }
        } catch {
          window.localStorage.removeItem(storageKey);
        }
      }
      setHasLoadedStorage(true);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!hasLoadedStorage) return;
    window.localStorage.setItem(storageKey, JSON.stringify(items));
  }, [hasLoadedStorage, items]);

  const value = useMemo<CartContextValue>(() => {
    const addItem = (product: AddableProduct, quantity = 1) => {
      setItems((current) => {
        const existing = current.find((item) => item.id === product.id);

        if (existing) {
          return current.map((item) => {
            if (item.id !== product.id) return item;
            const nextQuantity = item.quantity + quantity;
            return {
              ...item,
              quantity: nextQuantity,
              price: item.id === KALBIOTIK_PRODUCT_ID ? getKalbiotikUnitPrice(nextQuantity) : item.price,
            };
          });
        }

        return [
          ...current,
          {
            ...product,
            quantity,
            price: product.id === KALBIOTIK_PRODUCT_ID ? getKalbiotikUnitPrice(quantity) : product.price,
          },
        ];
      });
    };

    const decrementItem = (id: string) => {
      setItems((current) =>
        current
          .map((item) => {
            if (item.id !== id) return item;
            const nextQuantity = item.quantity - 1;
            return {
              ...item,
              quantity: nextQuantity,
              price: item.id === KALBIOTIK_PRODUCT_ID ? getKalbiotikUnitPrice(nextQuantity) : item.price,
            };
          })
          .filter((item) => item.quantity > 0)
      );
    };

    const removeItem = (id: string) => {
      setItems((current) => current.filter((item) => item.id !== id));
    };

    const clearCart = () => setItems([]);
    const count = items.reduce((total, item) => total + item.quantity, 0);
    const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);

    return { items, count, subtotal, addItem, decrementItem, removeItem, clearCart };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}
