import Link from "next/link";
import { notFound } from "next/navigation";
import { Minus, Plus, ShieldAlert, ShoppingCart, Truck } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { products, relatedProducts } from "@/data/products";

const formatter = new Intl.NumberFormat("sr-RS");

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    notFound();
  }

  return (
    <PageShell>
      <section className="px-4 py-10 md:px-6">
        <div className="mx-auto max-w-7xl">
          <Link href="/proizvodi" className="text-sm font-medium text-emerald-700">Nazad na proizvode</Link>
          <div className="mt-6 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div className={`grid min-h-[430px] place-items-center rounded-[2.5rem] border border-emerald-950/10 bg-gradient-to-br ${product.imageTone} p-8`}>
              <div className="h-72 w-52 rounded-[2rem] border border-white/80 bg-white/75 shadow-sm backdrop-blur" />
            </div>
            <div className="rounded-[2.5rem] border border-emerald-950/10 bg-white p-6 md:p-8">
              <div className="flex flex-wrap gap-2">
                <Badge className="rounded-full bg-emerald-50 text-emerald-700 shadow-none">{product.category}</Badge>
                <Badge variant="outline" className="rounded-full border-emerald-950/10">{product.available ? "Dostupno" : "Trenutno nedostupno"}</Badge>
              </div>
              <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">{product.brand}</p>
              <h1 className="mt-3 text-4xl font-semibold tracking-[-0.05em] text-slate-950 md:text-6xl">{product.name}</h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">{product.description}</p>
              <div className="mt-8 flex items-end gap-3">
                <p className="text-3xl font-semibold text-slate-950">{formatter.format(product.price)} RSD</p>
                {product.oldPrice ? <p className="pb-1 text-slate-400 line-through">{formatter.format(product.oldPrice)} RSD</p> : null}
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <div className="flex h-13 w-36 items-center justify-between rounded-full border border-emerald-950/10 px-4">
                  <button aria-label="Smanji količinu"><Minus className="h-4 w-4" /></button>
                  <span className="font-semibold">1</span>
                  <button aria-label="Povećaj količinu"><Plus className="h-4 w-4" /></button>
                </div>
                <Button className="h-13 flex-1 rounded-full bg-emerald-700 text-white hover:bg-emerald-800" disabled={!product.available}>
                  <ShoppingCart className="h-4 w-4" />
                  Dodaj u korpu
                </Button>
              </div>
              <div className="mt-6 grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
                <span className="flex items-center gap-2 rounded-2xl bg-emerald-50 p-3"><Truck className="h-4 w-4 text-emerald-700" /> Dostava na adresu</span>
                <span className="flex items-center gap-2 rounded-2xl bg-sky-50 p-3"><ShieldAlert className="h-4 w-4 text-sky-700" /> Proverite napomene</span>
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            <InfoCard title="Opis proizvoda" text={product.description} />
            <InfoCard title="Način upotrebe" text={product.usage} />
            <InfoCard title="Upozorenja i napomene" text={product.notes} />
          </div>

          <Separator className="my-12" />
          <h2 className="text-3xl font-semibold tracking-[-0.04em] text-slate-950">Povezani proizvodi</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}

function InfoCard({ title, text }: { title: string; text: string }) {
  return (
    <section className="rounded-[2rem] border border-emerald-950/10 bg-white p-6">
      <h2 className="font-semibold text-slate-950">{title}</h2>
      <p className="mt-3 text-sm leading-7 text-slate-600">{text}</p>
    </section>
  );
}
