"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useConceptCart } from "@/components/concept-2/concept-cart-context";

export function ConceptCartLink() {
  const { count } = useConceptCart();

  return (
    <Link href="/concept-2/korpa" className="inline-flex items-center gap-2 text-black/75 transition duration-200 hover:text-black">
      <ShoppingBag className="h-4 w-4" aria-hidden="true" />
      <span className="hidden sm:inline">Korpa</span>
      <span className="grid h-5 min-w-5 place-items-center border border-black/20 px-1 text-[10px] leading-none text-black">
        {count}
      </span>
    </Link>
  );
}
