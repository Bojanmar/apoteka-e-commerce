"use client";

import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";
import type { Product } from "@/types";
import { cn } from "@/lib/utils";

type CartProduct = Pick<Product, "id" | "slug" | "name" | "brand" | "category" | "price" | "oldPrice" | "available">;

export function AddToCartButton({
  product,
  className,
  compact = false,
  label = "Dodaj u korpu",
}: {
  product: CartProduct;
  className?: string;
  compact?: boolean;
  label?: string;
}) {
  const { addItem, items } = useCart();
  const isInCart = items.some((item) => item.id === product.id);

  if (compact) {
    return (
      <button
        className={cn(
          "grid h-8 w-8 shrink-0 place-items-center rounded-full border transition duration-200 ease-out hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/35 disabled:cursor-not-allowed disabled:opacity-45",
          isInCart
            ? "border-rose-200 bg-rose-50 text-rose-600 shadow-[0_8px_18px_rgba(225,29,72,0.16)] hover:bg-rose-100"
            : "border-emerald-700 bg-emerald-700 text-white hover:bg-emerald-800",
          className
        )}
        disabled={!product.available}
        aria-label={isInCart ? `${product.name} je u korpi` : `Dodaj ${product.name} u korpu`}
        aria-pressed={isInCart}
        onClick={() => addItem(product)}
        type="button"
      >
        <ShoppingCart className="h-4 w-4" />
      </button>
    );
  }

  return (
    <Button
      className={cn(
        "rounded-full",
        isInCart ? "bg-rose-600 text-white hover:bg-rose-700" : "bg-emerald-700 text-white hover:bg-emerald-800",
        className
      )}
      disabled={!product.available}
      aria-pressed={isInCart}
      onClick={() => addItem(product)}
      type="button"
    >
      <ShoppingCart className="h-4 w-4" />
      {label}
    </Button>
  );
}
