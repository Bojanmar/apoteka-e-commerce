"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ConceptProduct } from "@/data/concept2";

export type ConceptCartItem = Pick<ConceptProduct, "id" | "slug" | "name" | "brand" | "price" | "size" | "image"> & {
  quantity: number;
};

type ConceptCartContextValue = {
  items: ConceptCartItem[];
  count: number;
  subtotal: number;
  addItem: (product: ConceptProduct) => void;
  incrementItem: (id: string) => void;
  decrementItem: (id: string) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
};

const ConceptCartContext = createContext<ConceptCartContextValue | null>(null);
const storageKey = "apoteka-concept-2-cart";

export function ConceptCartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ConceptCartItem[]>(() => {
    if (typeof window === "undefined") return [];

    const stored = window.localStorage.getItem(storageKey);
    if (!stored) return [];

    try {
      return JSON.parse(stored) as ConceptCartItem[];
    } catch {
      window.localStorage.removeItem(storageKey);
      return [];
    }
  });

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify(items));
  }, [items]);

  const value = useMemo<ConceptCartContextValue>(() => {
    const addItem = (product: ConceptProduct) => {
      setItems((current) => {
        const existing = current.find((item) => item.id === product.id);

        if (existing) {
          return current.map((item) =>
            item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
          );
        }

        const { id, slug, name, brand, price, size, image } = product;
        return [...current, { id, slug, name, brand, price, size, image, quantity: 1 }];
      });
    };

    const decrementItem = (id: string) => {
      setItems((current) =>
        current
          .map((item) => (item.id === id ? { ...item, quantity: item.quantity - 1 } : item))
          .filter((item) => item.quantity > 0)
      );
    };

    const incrementItem = (id: string) => {
      setItems((current) =>
        current.map((item) => (item.id === id ? { ...item, quantity: item.quantity + 1 } : item))
      );
    };

    const removeItem = (id: string) => {
      setItems((current) => current.filter((item) => item.id !== id));
    };

    const clearCart = () => setItems([]);
    const count = items.reduce((total, item) => total + item.quantity, 0);
    const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);

    return { items, count, subtotal, addItem, incrementItem, decrementItem, removeItem, clearCart };
  }, [items]);

  return <ConceptCartContext.Provider value={value}>{children}</ConceptCartContext.Provider>;
}

export function useConceptCart() {
  const context = useContext(ConceptCartContext);

  if (!context) {
    throw new Error("useConceptCart must be used inside ConceptCartProvider");
  }

  return context;
}
