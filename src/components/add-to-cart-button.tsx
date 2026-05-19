"use client";

import { Check, Plus, ShoppingCart } from "lucide-react";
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
    const Icon = isInCart ? Check : Plus;

    return (
      <button
        className={cn(
          "grid h-9 w-9 shrink-0 place-items-center border transition duration-200 ease-out hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/35 disabled:cursor-not-allowed disabled:opacity-45",
          isInCart
            ? "border-[#315c45] bg-[#315c45] text-white shadow-[0_8px_18px_rgba(49,92,69,0.16)] hover:bg-[#315c45]"
            : "border-black/15 bg-transparent text-black hover:border-black hover:bg-black hover:text-white",
          className
        )}
        disabled={!product.available}
        aria-label={isInCart ? `${product.name} je u korpi` : `Dodaj ${product.name} u korpu`}
        aria-pressed={isInCart}
        onClick={() => addItem(product)}
        type="button"
      >
        <Icon className="h-4 w-4" />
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
