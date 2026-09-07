"use client";

import { useRouter } from "next/navigation";
import { Check, CreditCard, Gift, ShoppingCart, Truck } from "lucide-react";
import { useMemo } from "react";
import { useCart } from "@/lib/cart";
import type { Product } from "@/types";
import { cn } from "@/lib/utils";

type KalbiotikProduct = Pick<Product, "id" | "slug" | "name" | "brand" | "category" | "price" | "oldPrice" | "image"> & {
  available: boolean;
};

const formatter = new Intl.NumberFormat("sr-RS", {
  maximumFractionDigits: 0,
});

const productHighlights = [
  "1 pakovanje Kalbiotik SB 10 kapsula",
  "Jednostavan dnevni probiotski izbor",
  "Cena po pakovanju 395 RSD",
];

export function KalbiotikOfferSelector({ product, className }: { product: KalbiotikProduct; className?: string }) {
  const { addItem, items, removeItem } = useCart();
  const router = useRouter();

  const productForCart = useMemo(
    () => ({
      id: product.id,
      slug: product.slug,
      name: product.name,
      brand: product.brand,
      category: product.category,
      price: product.price,
      oldPrice: product.oldPrice,
      image: product.image,
    }),
    [product]
  );

  const hasKalbiotikInCart = items.some((item) => item.id === product.id);

  const buyProduct = () => {
    if (!product.available) return;

    if (hasKalbiotikInCart) {
      removeItem(product.id);
    }

    addItem(productForCart, 1);
    router.push("/placanje");
  };

  return (
    <div className={cn("w-full bg-[#FBF8F4] p-4 shadow-[0_18px_52px_rgba(76,61,43,0.06)] md:p-5", className)}>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#6F8F72]">{product.brand}</p>
          <h2 className="mt-1 text-2xl font-medium tracking-[-0.04em] text-[#1F2A44]">Kalbiotik SB 10 kapsula</h2>
        </div>
        <p className="text-right text-2xl font-semibold tracking-[-0.04em] text-[#1F2A44]">
          {formatter.format(product.price)} RSD
        </p>
      </div>

      <div className="mt-5 grid gap-3 md:grid-cols-3">
        {productHighlights.map((highlight) => (
          <div key={highlight} className="flex min-h-24 items-start gap-2.5 bg-[#FDFCF8] p-4 ring-1 ring-[#E2D8C9]">
            <Check className="mt-1 h-4 w-4 shrink-0 text-[#008A5B]" />
            <span className="text-sm leading-6 text-[#5F5A52]">{highlight}</span>
          </div>
        ))}
      </div>

      <div className="mt-4 grid gap-4 bg-[#FDFCF8] p-4 ring-1 ring-[#E2D8C9] md:grid-cols-[1fr_auto] md:items-center">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#5F5A52]">
          <span>
            Proizvod: <strong className="font-medium text-[#1F2A44]">Kalbiotik SB 10 kapsula</strong>
          </span>
          <span className="border-l border-[#D8D1C6] pl-5">
            <strong className="font-medium text-[#1F2A44]">10</strong> kapsula
          </span>
          <span className="border-l border-[#D8D1C6] pl-5">
            Cena: <strong className="font-medium text-[#1F2A44]">{formatter.format(product.price)} RSD</strong>
          </span>
        </div>
        <button
          type="button"
          onClick={buyProduct}
          disabled={!product.available}
          className="inline-flex h-13 w-full items-center justify-center gap-3 whitespace-nowrap bg-[#1F1F1F] px-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#2C3446] disabled:cursor-not-allowed disabled:opacity-55 md:h-14 md:w-[260px] md:px-6 md:text-[12px]"
        >
          <ShoppingCart className="h-5 w-5" />
          Kupi Kalbiotik SB
        </button>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-[#6D665B]">
        <span className="inline-flex items-center gap-2">
          <Truck className="h-4 w-4 text-[#008A5B]" />
          Placanje pouzecem
        </span>
        <span className="inline-flex items-center gap-2">
          <CreditCard className="h-4 w-4 text-[#008A5B]" />
          Placanje karticama
        </span>
        <span className="inline-flex items-center gap-2">
          <Gift className="h-4 w-4 text-[#008A5B]" />
          Stize za 2-5 dana
        </span>
      </div>
    </div>
  );
}
