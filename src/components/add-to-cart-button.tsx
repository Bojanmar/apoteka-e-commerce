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
  const { addItem, items, removeItem } = useCart();
  const isInCart = items.some((item) => item.id === product.id);
  const toggleItem = () => {
    if (isInCart) {
      removeItem(product.id);
      return;
    }

    addItem(product);
  };

  if (compact) {
    const Icon = isInCart ? Check : Plus;

    return (
      <button
        className={cn(
          "grid h-9 w-9 shrink-0 place-items-center border transition duration-200 ease-out hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/35 disabled:cursor-not-allowed disabled:opacity-45",
          isInCart
            ? "border-[#6F8F72] bg-[#6F8F72] text-white shadow-[0_8px_18px_rgba(77,91,66,0.16)] hover:bg-[#637F66]"
            : "border-[#D8CDBB] bg-transparent text-[#1F2A44] hover:border-[#1F2A44] hover:bg-[#1F2A44] hover:text-white",
          className
        )}
        disabled={!product.available}
        aria-label={isInCart ? `Ukloni ${product.name} iz korpe` : `Dodaj ${product.name} u korpu`}
        aria-pressed={isInCart}
        onClick={toggleItem}
        type="button"
      >
        <Icon className="h-4 w-4" />
      </button>
    );
  }

  return (
    <Button
      className={cn(
        "rounded-[6px]",
        isInCart ? "bg-[#9B6A4F] text-white hover:bg-[#8A5F48]" : "bg-[#1F2A44] text-white hover:bg-[#24324A]",
        className
      )}
      disabled={!product.available}
      aria-pressed={isInCart}
      onClick={toggleItem}
      type="button"
    >
      <ShoppingCart className="h-4 w-4" />
      {isInCart ? "Ukloni iz korpe" : label}
    </Button>
  );
}
