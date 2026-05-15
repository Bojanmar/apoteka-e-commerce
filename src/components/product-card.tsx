import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Product } from "@/types";

const formatter = new Intl.NumberFormat("sr-RS");

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group overflow-hidden rounded-[1.6rem] border border-emerald-950/10 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_60px_rgba(15,54,44,0.08)] md:rounded-[2rem]">
      <Link href={`/proizvodi/${product.slug}`} className="block">
        <div className={`relative m-2 grid aspect-[16/10] place-items-center rounded-[1.25rem] bg-gradient-to-br md:m-3 md:aspect-[4/3] md:rounded-[1.5rem] ${product.imageTone}`}>
          {product.discount ? (
            <Badge className="absolute left-3 top-3 rounded-full bg-white text-emerald-800 shadow-none">{product.discount}</Badge>
          ) : null}
          <div className="h-20 w-14 rounded-3xl border border-white/70 bg-white/75 shadow-sm backdrop-blur md:h-28 md:w-20" />
        </div>
      </Link>
      <div className="p-4 pt-2 md:p-5 md:pt-2">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-emerald-700">{product.brand}</p>
        <Link href={`/proizvodi/${product.slug}`}>
          <h3 className="mt-2 text-base font-semibold leading-6 text-slate-950 md:min-h-12">{product.name}</h3>
        </Link>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-500">{product.description}</p>
        <div className="mt-4 flex items-end justify-between gap-3 md:mt-5">
          <div>
            <p className="text-lg font-semibold text-slate-950">{formatter.format(product.price)} RSD</p>
            {product.oldPrice ? <p className="text-xs text-slate-400 line-through">{formatter.format(product.oldPrice)} RSD</p> : null}
          </div>
          <Button size="icon" className="rounded-full bg-emerald-700 text-white hover:bg-emerald-800" disabled={!product.available} aria-label="Dodaj u korpu">
            <ShoppingCart className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </article>
  );
}
