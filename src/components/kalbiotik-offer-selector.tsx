"use client";

import Image from "next/image";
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

export function KalbiotikOfferSelector({ product }: { product: KalbiotikProduct }) {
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
    <section className="bg-[#FDFCF8] px-4 py-12 md:px-6 md:py-16">
      <div className="mx-auto grid max-w-[1180px] gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
        <div className="lg:sticky lg:top-24">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#6F8F72]">Izaberi opciju</p>
          <h2 className="mt-4 text-4xl font-light tracking-[-0.05em] text-[#1F2A44] md:text-5xl">
            Dodaj Kalbiotik i predji odmah na placanje.
          </h2>
          <div className="mt-7 flex items-center gap-5 border border-[#ECE6DD] bg-[#FBF8F4] p-5">
            <div className="relative h-24 w-32 shrink-0">
              <Image src="/kalbiotik-box.png" alt="Kalbiotik SB" fill sizes="128px" className="object-contain" />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#6F8F72]">{product.brand}</p>
              <p className="mt-2 text-lg font-medium text-[#1F2A44]">{product.name}</p>
              <p className="mt-1 text-sm text-[#6D665B]">Cena jednog pakovanja: {formatter.format(product.price)} RSD</p>
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center gap-4">
            <span className="h-px flex-1 bg-[#D7C9B7]" />
            <p className="text-center text-[12px] font-semibold uppercase tracking-[0.22em] text-[#1F2A44]">
              Izaberi paket
            </p>
            <span className="h-px flex-1 bg-[#D7C9B7]" />
          </div>

          <div className="mt-6 grid gap-4">
            {options.map((option) => {
              const isSelected = option.id === selected.id;
              const optionTotal = option.packs * product.price;
              const optionUnit = optionTotal / option.capsules;

              return (
                <label
                  key={option.id}
                  className={cn(
                    "relative cursor-pointer border bg-[#FBF8F4] p-5 transition duration-200",
                    isSelected
                      ? "border-[#1F2A44] shadow-[0_18px_40px_rgba(31,42,68,0.12)]"
                      : "border-[#D8D1C6] hover:border-[#6F8F72]"
                  )}
                >
                  {option.badge ? (
                    <span className="absolute right-4 top-0 -translate-y-1/2 bg-[#A9F4BB] px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0B5F42]">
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
                  <span className="flex items-start gap-4">
                    <span
                      className={cn(
                        "mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border",
                        isSelected ? "border-[#1F2A44] bg-[#1F2A44]" : "border-[#BDB7AF] bg-white"
                      )}
                    >
                      {isSelected ? <span className="h-2.5 w-2.5 rounded-full bg-white" /> : null}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-baseline justify-between gap-3">
                        <span>
                          <span className="text-2xl font-semibold tracking-[-0.03em] text-[#1F2A44]">{option.label}</span>
                          <span className="ml-3 inline-flex bg-[#E9E0D5] px-3 py-1 text-sm text-[#004D40]">{option.capsules} kapsula</span>
                        </span>
                        <span className="text-2xl font-semibold tracking-[-0.03em] text-black">
                          {formatter.format(optionTotal)} RSD
                        </span>
                      </span>
                      <span className="mt-1 block text-sm font-medium text-[#007B55]">
                        {formatter.format(optionUnit)} RSD / kapsula
                      </span>
                      <span className="mt-5 grid gap-2 text-sm leading-6 text-[#5F5A52]">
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
            className="mt-7 inline-flex h-16 w-full items-center justify-center gap-3 bg-[#1F1F1F] px-6 text-[13px] font-semibold uppercase tracking-[0.22em] text-white transition hover:bg-[#2C3446] disabled:cursor-not-allowed disabled:opacity-55"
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
      </div>
    </section>
  );
}
