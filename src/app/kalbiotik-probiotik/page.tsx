import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Truck } from "lucide-react";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { PageShell } from "@/components/page-shell";
import { Badge } from "@/components/ui/badge";
import { getCatalogProducts } from "@/lib/catalog";

const formatter = new Intl.NumberFormat("sr-RS");

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Kalbiotik probiotik",
  description: "Kalbiotik SB probiotik kao istaknut proizvod online apoteke Kalitea, sa jasnom dostupnoscu i brzom online porudzbinom.",
  alternates: {
    canonical: "/kalbiotik-probiotik",
  },
};

export default async function KalbiotikProbiotikPage() {
  const products = await getCatalogProducts();
  const product =
    products.find((item) => item.category.toLowerCase().includes("kalbiotik")) ??
    products.find((item) => item.slug.includes("probiotik"));
  const productImage = "/kalbiotik.jpg";

  return (
    <PageShell>
      <section className="bg-[#FBF8F4] px-4 py-8 md:px-6 md:py-10">
        <div className="mx-auto grid max-w-[1480px] gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
          <div className="relative min-h-[420px] overflow-hidden border border-[#E1E8D8] bg-[#F7FAF1]">
            <Image
              src={productImage}
              alt={product?.name ?? "Kalbiotik SB probiotik"}
              fill
              priority
              sizes="(min-width: 1024px) 44vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1F2A44]/35 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center gap-2">
              <Badge className="rounded-none bg-white text-[#1F2A44] shadow-none">Kalbiotik SB</Badge>
              <Badge className="rounded-none bg-[#B8892F] text-white shadow-none">Istaknut proizvod</Badge>
            </div>
          </div>

          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#B8892F]">Kalitea preporuka</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-light tracking-[-0.05em] text-[#1F2A44] md:text-6xl">
              Kalbiotik probiotik
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-[#6D665B]">
              Posebno izdvojen probiotik iz ponude apoteke, namenjen kupcima koji traze jednostavan put do preporucenog
              proizvoda, jasne dostupnosti i brze online porudzbine.
            </p>

            {product ? (
              <div className="mt-8 border border-[#ECE6DD] bg-[#FDFCF8] p-5">
                <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                  <div>
                    <p className="text-sm font-medium uppercase tracking-[0.18em] text-[#6F8F72]">{product.brand}</p>
                    <h2 className="mt-2 text-2xl font-light tracking-[-0.04em] text-[#1F2A44]">{product.name}</h2>
                    <p className="mt-3 max-w-xl text-sm leading-7 text-[#6D665B]">{product.description}</p>
                  </div>
                  <div className="shrink-0">
                    <p className="text-3xl font-light text-[#1F2A44]">{formatter.format(product.price)} RSD</p>
                    {product.oldPrice ? <p className="mt-1 text-sm text-[#6D665B] line-through">{formatter.format(product.oldPrice)} RSD</p> : null}
                  </div>
                </div>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <AddToCartButton product={product} className="h-12 flex-1" />
                  <Link
                    href={`/proizvodi/${product.slug}`}
                    className="inline-flex h-12 items-center justify-center gap-2 border border-[#D7C9B7] px-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1F2A44] transition hover:bg-[#EEF1E8]"
                  >
                    Detalji <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ) : (
              <div className="mt-8 border border-[#D7C9B7] bg-[#FDFCF8] p-5 text-sm leading-7 text-[#6D665B]">
                Kalbiotik proizvod jos nije pronadjen u katalogu. Stranica je spremna, a kupovina ce se povezati cim proizvod
                bude dodat u bazu.
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="bg-[#FDFCF8] px-4 py-10 md:px-6">
        <div className="mx-auto grid max-w-[1480px] gap-4 md:grid-cols-3">
          <InfoItem icon={CheckCircle2} title="Jasan fokus" text="Posebna stranica vodi kupca direktno na Kalbiotik bez lutanja kroz kategorije." />
          <InfoItem icon={ShieldCheck} title="Apotekarski ton" text="Tekst ostaje informativan i oprezan dok ne unesemo zvanicnu deklaraciju." />
          <InfoItem icon={Truck} title="Spremno za prodaju" text="Kada Phoebis posalje cenu i lager, stranica automatski koristi podatke iz kataloga." />
        </div>
      </section>
    </PageShell>
  );
}

function InfoItem({ icon: Icon, title, text }: { icon: typeof CheckCircle2; title: string; text: string }) {
  return (
    <article className="border border-[#ECE6DD] bg-[#FBF8F4] p-5">
      <Icon className="h-5 w-5 text-[#6F8F72]" />
      <h2 className="mt-4 font-medium text-[#1F2A44]">{title}</h2>
      <p className="mt-3 text-sm leading-7 text-[#6D665B]">{text}</p>
    </article>
  );
}
