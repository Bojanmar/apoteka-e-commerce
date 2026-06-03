"use client";

import { useRouter } from "next/navigation";
import { Check, Gift, ShoppingCart, Truck } from "lucide-react";
import { useMemo, useState } from "react";
import { useCart } from "@/lib/cart";
import type { Product } from "@/types";
import { cn } from "@/lib/utils";

type KalbiotikProduct = Pick<Product, "id" | "slug" | "name" | "brand" | "category" | "price" | "oldPrice" | "image"> & {
  available: boolean;
};

type OfferOption = {
  id: string;
  label: string;
  capsules: number;
  packs: number;
  badge?: string;
  bullets: string[];
};

const formatter = new Intl.NumberFormat("sr-RS", {
  maximumFractionDigits: 0,
});

const options: OfferOption[] = [
  {
    id: "1-month",
    label: "1 mesec",
    capsules: 30,
    packs: 3,
    bullets: ["3 pakovanja Kalbiotik SB 10 kapsula", "Rutina za 30 dana"],
  },
  {
    id: "3-months",
    label: "3 meseca",
    capsules: 90,
    packs: 9,
    badge: "Najcesci izbor",
    bullets: ["9 pakovanja Kalbiotik SB 10 kapsula", "Plan za 90 dana", "Manje ponavljanja porudzbine"],
  },
  {
    id: "6-months",
    label: "6 meseci",
    capsules: 180,
    packs: 18,
    bullets: ["18 pakovanja Kalbiotik SB 10 kapsula", "Plan za 180 dana", "Prakticno za porodicnu zalihu"],
  },
];

export function KalbiotikOfferSelector({ product, className }: { product: KalbiotikProduct; className?: string }) {
  const [selectedId, setSelectedId] = useState(options[1].id);
  const selected = options.find((option) => option.id === selectedId) ?? options[1];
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

  const total = selected.packs * product.price;
  const pricePerCapsule = total / selected.capsules;
  const hasKalbiotikInCart = items.some((item) => item.id === product.id);

  const buySelected = () => {
    if (!product.available) return;

    if (hasKalbiotikInCart) {
      removeItem(product.id);
    }

    addItem(productForCart, selected.packs);
    router.push("/placanje");
  };

  return (
    <div className={cn("w-full", className)}>
      <div className="flex items-center gap-4">
        <span className="h-px flex-1 bg-[#D7C9B7]" />
        <p className="text-center text-[12px] font-semibold uppercase tracking-[0.22em] text-[#1F2A44]">
          Izaberi paket
        </p>
        <span className="h-px flex-1 bg-[#D7C9B7]" />
      </div>

      <div className="mt-5 grid gap-3">
        {options.map((option) => {
          const isSelected = option.id === selected.id;
          const optionTotal = option.packs * product.price;
          const optionUnit = optionTotal / option.capsules;

          return (
            <label
              key={option.id}
              className={cn(
                "relative cursor-pointer border bg-[#FBF8F4] p-4 transition duration-200 md:p-5",
                isSelected
                  ? "border-[#1F2A44] shadow-[0_18px_40px_rgba(31,42,68,0.12)]"
                  : "border-[#D8D1C6] hover:border-[#6F8F72]"
              )}
            >
              {option.badge ? (
                <span className="absolute right-4 top-0 -translate-y-1/2 bg-[#A9F4BB] px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0B5F42] md:px-5 md:py-2 md:text-[11px]">
                  {option.badge}
                </span>
              ) : null}
              <input
                type="radio"
                name="kalbiotik-offer"
                value={option.id}
                checked={isSelected}
                onChange={() => setSelectedId(option.id)}
                className="sr-only"
              />
              <span className="flex items-start gap-3 md:gap-4">
                <span
                  className={cn(
                    "mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border md:h-7 md:w-7",
                    isSelected ? "border-[#1F2A44] bg-[#1F2A44]" : "border-[#BDB7AF] bg-white"
                  )}
                >
                  {isSelected ? <span className="h-2 w-2 rounded-full bg-white md:h-2.5 md:w-2.5" /> : null}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-baseline justify-between gap-3">
                    <span>
                      <span className="text-xl font-semibold tracking-[-0.03em] text-[#1F2A44] md:text-2xl">{option.label}</span>
                      <span className="ml-2 inline-flex bg-[#E9E0D5] px-2.5 py-1 text-xs text-[#004D40] md:ml-3 md:px-3 md:text-sm">{option.capsules} kapsula</span>
                    </span>
                    <span className="text-xl font-semibold tracking-[-0.03em] text-black md:text-2xl">
                      {formatter.format(optionTotal)} RSD
                    </span>
                  </span>
                  <span className="mt-1 block text-sm font-medium text-[#007B55]">
                    {formatter.format(optionUnit)} RSD / kapsula
                  </span>
                  <span className="mt-4 grid gap-1.5 text-sm leading-6 text-[#5F5A52]">
                    {option.bullets.map((bullet) => (
                      <span key={bullet} className="flex items-start gap-3">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-[#008A5B]" />
                        <span>{bullet}</span>
                      </span>
                    ))}
                  </span>
                </span>
              </span>
            </label>
          );
        })}
      </div>

      <button
        type="button"
        onClick={buySelected}
        disabled={!product.available}
        className="mt-5 inline-flex h-14 w-full items-center justify-center gap-3 bg-[#1F1F1F] px-6 text-[12px] font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-[#2C3446] disabled:cursor-not-allowed disabled:opacity-55 md:h-15 md:text-[13px]"
      >
        <ShoppingCart className="h-5 w-5" />
        Kupi Kalbiotik
      </button>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-[#6D665B]">
        <span className="inline-flex items-center gap-2">
          <Truck className="h-4 w-4 text-[#008A5B]" />
          Placanje pouzecem
        </span>
        <span className="inline-flex items-center gap-2">
          <Gift className="h-4 w-4 text-[#008A5B]" />
          Izabrano: {formatter.format(total)} RSD, {formatter.format(pricePerCapsule)} RSD po kapsuli
        </span>
      </div>
    </div>
  );
}
