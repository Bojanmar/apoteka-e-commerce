"use client";

import { useRouter } from "next/navigation";
import { Check, CreditCard, Gift, ShoppingCart, Truck } from "lucide-react";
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
  total: number;
  badge?: string;
  bullets: string[];
};

const formatter = new Intl.NumberFormat("sr-RS", {
  maximumFractionDigits: 0,
});

const options: OfferOption[] = [
  {
    id: "1-pack",
    label: "Jedno pakovanje",
    capsules: 10,
    packs: 1,
    total: 590,
    bullets: ["1 pakovanje Kalbiotik SB 10 kapsula", "Praktičan izbor za probu"],
  },
  {
    id: "3-packs",
    label: "Mesečna terapija",
    capsules: 30,
    packs: 3,
    total: 1590,
    badge: "Najčešći izbor",
    bullets: ["3 pakovanja Kalbiotik SB 10 kapsula", "Rutina za 30 dana", "Ušteda 180 RSD"],
  },
  {
    id: "6-packs",
    label: "Šest pakovanja",
    capsules: 60,
    packs: 6,
    total: 2790,
    bullets: ["6 pakovanja Kalbiotik SB 10 kapsula", "Plan za 60 dana", "Ušteda 750 RSD"],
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
      price: selected.total / selected.packs,
      oldPrice: product.oldPrice,
      image: product.image,
    }),
    [product, selected]
  );

  const total = selected.total;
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
    <div className={cn("w-full bg-[#FBF8F4] p-4 shadow-[0_18px_52px_rgba(76,61,43,0.06)] md:p-5", className)}>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#6F8F72]">{product.brand}</p>
          <h2 className="mt-1 text-2xl font-medium tracking-[-0.04em] text-[#1F2A44]">Izaberi paket</h2>
        </div>
        <p className="text-right text-sm text-[#6D665B]">
          1 pakovanje: <span className="font-medium text-[#1F2A44]">590 RSD</span>
        </p>
      </div>

      <div className="mt-5 grid gap-3 md:grid-cols-3">
        {options.map((option) => {
          const isSelected = option.id === selected.id;
          const optionTotal = option.total;
          const optionUnit = optionTotal / option.capsules;

          return (
            <label
              key={option.id}
              className={cn(
                "relative flex min-h-[244px] cursor-pointer flex-col bg-[#FDFCF8] p-4 ring-1 ring-[#E2D8C9] transition duration-200",
                isSelected
                  ? "bg-white shadow-[0_14px_34px_rgba(31,42,68,0.12)] ring-2 ring-[#1F2A44]"
                  : "hover:bg-white hover:ring-[#6F8F72]"
              )}
            >
              <input
                type="radio"
                name="kalbiotik-offer"
                value={option.id}
                checked={isSelected}
                onChange={() => setSelectedId(option.id)}
                className="sr-only"
              />
              <span className="flex items-center justify-between gap-3">
                <span
                  className={cn(
                    "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border",
                    isSelected ? "border-[#1F2A44] bg-[#1F2A44]" : "border-[#BDB7AF] bg-white"
                  )}
                >
                  {isSelected ? <span className="h-2 w-2 rounded-full bg-white" /> : null}
                </span>
                {option.badge ? (
                  <span className="inline-flex bg-[#A9F4BB] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0B5F42]">
                    {option.badge}
                  </span>
                ) : null}
              </span>
              <span className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-xl font-semibold tracking-[-0.03em] text-[#1F2A44]">{option.label}</span>
                <span className="inline-flex bg-[#E9E0D5] px-2.5 py-1 text-xs text-[#004D40]">{option.capsules} kapsula</span>
              </span>
              <span className="mt-2 text-sm font-medium text-[#007B55]">{formatter.format(optionUnit)} RSD / kapsula</span>
              <span className="mt-4 grid gap-1.5 text-sm leading-6 text-[#5F5A52]">
                {option.bullets.map((bullet) => (
                  <span key={bullet} className="flex items-start gap-2.5">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#008A5B]" />
                    <span>{bullet}</span>
                  </span>
                ))}
              </span>
              <span className="mt-auto pt-5 text-2xl font-semibold tracking-[-0.04em] text-black">
                {formatter.format(optionTotal)} RSD
              </span>
            </label>
          );
        })}
      </div>

      <div className="mt-4 grid gap-4 bg-[#FDFCF8] p-4 ring-1 ring-[#E2D8C9] md:grid-cols-[1fr_auto] md:items-center">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#5F5A52]">
          <span>
            Izabrano: <strong className="font-medium text-[#1F2A44]">{selected.label}</strong>
          </span>
          <span className="border-l border-[#D8D1C6] pl-5">
            <strong className="font-medium text-[#1F2A44]">{selected.capsules}</strong> kapsula
          </span>
          <span className="border-l border-[#D8D1C6] pl-5">
            <strong className="font-medium text-[#1F2A44]">{formatter.format(pricePerCapsule)} RSD</strong> po kapsuli
          </span>
          <span className="border-l border-[#D8D1C6] pl-5">
            Ukupno: <strong className="font-medium text-[#1F2A44]">{formatter.format(total)} RSD</strong>
          </span>
        </div>
        <button
          type="button"
          onClick={buySelected}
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
          Plaćanje pouzećem
        </span>
        <span className="inline-flex items-center gap-2">
          <CreditCard className="h-4 w-4 text-[#008A5B]" />
          Plaćanje karticama
        </span>
        <span className="inline-flex items-center gap-2">
          <Gift className="h-4 w-4 text-[#008A5B]" />
          Stiže za 2-5 dana
        </span>
      </div>
    </div>
  );
}
