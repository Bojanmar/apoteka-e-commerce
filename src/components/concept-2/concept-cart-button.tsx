"use client";

import { Check, Plus } from "lucide-react";
import { useState } from "react";
import { useConceptCart } from "@/components/concept-2/concept-cart-context";
import { cn } from "@/lib/utils";
import type { ConceptProduct } from "@/data/concept2";

export function ConceptCartButton({
  product,
  label = "Dodaj u korpu",
  compact = false,
  className,
}: {
  product: ConceptProduct;
  label?: string;
  compact?: boolean;
  className?: string;
}) {
  const { addItem, items } = useConceptCart();
  const [added, setAdded] = useState(false);
  const isInCart = items.some((item) => item.id === product.id);
  const isAdded = added || isInCart;
  const Icon = isAdded ? Check : Plus;

  const handleAdd = () => {
    addItem(product);
    setAdded(true);
  };

  if (compact) {
    return (
      <button
        type="button"
        aria-pressed={isAdded}
        aria-label={isAdded ? "Dodato u korpu" : "Dodaj u korpu"}
        onClick={handleAdd}
        className={cn(
          "inline-grid h-9 w-9 place-items-center border border-black/15 bg-transparent text-black transition duration-200 hover:border-black hover:bg-black hover:text-white",
          isAdded && "border-[#315c45] bg-[#315c45] text-white",
          className
        )}
      >
        <Icon className="h-4 w-4" aria-hidden="true" />
      </button>
    );
  }

  return (
    <button
      type="button"
      aria-pressed={isAdded}
      onClick={handleAdd}
      className={cn(
        "inline-flex h-12 items-center justify-center gap-3 border border-black bg-black px-8 text-[11px] uppercase tracking-[0.22em] text-white transition duration-200 hover:bg-transparent hover:text-black",
        isAdded && "border-[#315c45] bg-[#315c45] text-white hover:bg-[#315c45] hover:text-white",
        className
      )}
    >
      <Icon className="h-4 w-4" aria-hidden="true" />
      {isAdded ? "Dodato" : label}
    </button>
  );
}
