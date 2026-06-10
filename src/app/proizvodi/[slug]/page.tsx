import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2, ChevronRight, MessageCircle, PackageCheck, ShieldAlert, ShieldCheck, Truck } from "lucide-react";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { PageShell } from "@/components/page-shell";
import { ProductCard } from "@/components/product-card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { getCatalogProductBySlug, getCatalogProducts } from "@/lib/catalog";
import { absoluteUrl, JsonLd, truncateMeta } from "@/lib/seo";

const formatter = new Intl.NumberFormat("sr-RS");

export const dynamic = "force-dynamic";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getCatalogProductBySlug(slug);

  if (!product) {
    return {
      title: "Proizvod nije pronadjen",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const description = truncateMeta(product.description || `${product.name} u online apoteci Kalitea.`);

  return {
    title: product.name,
    description,
    alternates: {
      canonical: `/proizvodi/${product.slug}`,
    },
    openGraph: {
      type: "website",
      title: product.name,
      description,
      url: `/proizvodi/${product.slug}`,
      images: product.image ? [{ url: absoluteUrl(product.image), alt: product.name }] : [{ url: "/logo-transparent.png", alt: "Apoteka Kalitea" }],
    },
    twitter: {
      card: "summary_large_image",
      title: product.name,
      description,
      images: product.image ? [absoluteUrl(product.image)] : ["/logo-transparent.png"],
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getCatalogProductBySlug(slug);
  const relatedProducts = (await getCatalogProducts()).filter((item) => item.slug !== slug).slice(0, 4);

  if (!product) {
    notFound();
  }

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.image ? absoluteUrl(product.image) : absoluteUrl("/logo-transparent.png"),
    brand: {
      "@type": "Brand",
      name: product.brand,
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "RSD",
      price: product.price,
      availability: product.available ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      url: absoluteUrl(`/proizvodi/${product.slug}`),
      itemCondition: "https://schema.org/NewCondition",
    },
  };

  return (
    <PageShell>
      <JsonLd data={productJsonLd} />
      <section className="bg-[#FBF8F4] px-4 py-8 md:px-6 md:py-10">
        <div className="mx-auto max-w-[1480px]">
          <nav className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#7A746B]" aria-label="Putanja">
            <Link href="/proizvodi" className="transition hover:text-[#6F8F72]">Proizvodi</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="truncate text-[#1F2A44]">{product.category}</span>
          </nav>

          <div className="mt-7 grid gap-8 lg:grid-cols-[minmax(360px,0.76fr)_minmax(0,1.24fr)] lg:items-stretch lg:gap-14">
            <div className="relative grid min-h-[320px] place-items-center overflow-hidden border border-[#E7DED1] bg-[#F1EBE1] p-5 md:min-h-[400px] md:p-6 lg:h-full">
              <div aria-hidden="true" className="absolute inset-x-[12%] bottom-[8%] h-20 bg-[radial-gradient(ellipse_at_center,rgba(31,42,68,0.13),transparent_66%)] blur-2xl" />
              {product.image ? (
                <Image
                  src={product.image}
                  alt={product.name}
                  width={520}
                  height={520}
                  priority
                  className="relative max-h-[390px] w-full object-contain mix-blend-multiply drop-shadow-[0_18px_24px_rgba(31,42,68,0.1)] [mask-composite:intersect] [mask-image:linear-gradient(to_right,transparent_0%,#000_14%,#000_86%,transparent_100%),linear-gradient(to_bottom,transparent_0%,#000_14%,#000_86%,transparent_100%)]"
                />
              ) : (
                <div className="h-72 w-52 rounded-[2rem] border border-white/80 bg-white/75 shadow-sm backdrop-blur" />
              )}
            </div>

            <aside className="flex h-full flex-col">
              <div className="flex flex-wrap gap-2">
                <Badge className="rounded-none bg-[#EEF1E8] text-[#6F8F72] shadow-none">{product.category}</Badge>
                <Badge variant="outline" className="rounded-none border-[#ECE6DD]">{product.available ? "Dostupno" : "Trenutno nedostupno"}</Badge>
              </div>
              <p className="mt-6 text-sm font-medium uppercase tracking-[0.2em] text-[#6F8F72]">{product.brand}</p>
              <h1 className="mt-3 text-3xl font-light tracking-[-0.05em] text-[#1F2A44] md:text-5xl">{product.name}</h1>
              <div className="mt-7 grid border-y border-[#E7DED1] md:grid-cols-2">
                <div className="flex flex-col justify-between py-5 md:pr-6">
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-[#7A746B]">Cena</p>
                      <p className="mt-1 text-3xl font-medium tracking-[-0.04em] text-[#1F2A44]">{formatter.format(product.price)} RSD</p>
                    </div>
                    {product.oldPrice ? <p className="pb-1 text-[#6D665B] line-through">{formatter.format(product.oldPrice)} RSD</p> : null}
                  </div>
                  {product.unitPrice ? <p className="mt-2 text-sm text-[#6D665B]">{product.unitPrice}</p> : null}
                  <AddToCartButton product={product} className="mt-5 h-12 w-full text-[11px] font-semibold uppercase tracking-[0.2em]" />
                </div>
                <div className="grid content-center gap-3 border-t border-[#E7DED1] py-5 text-sm text-[#586173] md:border-l md:border-t-0 md:pl-6">
                  <TrustLine icon={Truck} text="Dostava na adresu širom Srbije" />
                  <TrustLine icon={PackageCheck} text={product.available ? "Proizvod je spreman za poručivanje" : "Kontaktirajte nas za proveru dostupnosti"} />
                  <TrustLine icon={ShieldCheck} text="Jasne informacije i sigurna porudžbina" />
                </div>
              </div>

              <Link href="/kontakt" className="group mt-auto flex items-center justify-between border-y border-[#D7C9B7] py-4 text-sm text-[#1F2A44] transition hover:border-[#6F8F72] lg:mt-6">
                <span className="flex items-center gap-3">
                  <span className="grid h-8 w-8 place-items-center bg-[#EEF1E8] text-[#6F8F72] transition group-hover:bg-[#E5EBE0]">
                    <MessageCircle className="h-4 w-4" />
                  </span>
                  Niste sigurni da li je proizvod za vas?
                </span>
                <span className="border-b border-[#B8892F]/40 pb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6F8F72] transition group-hover:border-[#6F8F72]">Pitaj farmaceuta</span>
              </Link>
            </aside>
          </div>

          <section className="mt-14 grid gap-10 border-t border-[#D7C9B7] pt-10 lg:grid-cols-[0.65fr_1.35fr]">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#6F8F72]">Informacije o proizvodu</p>
              <h2 className="mt-4 text-3xl font-light tracking-[-0.04em] text-[#1F2A44] md:text-4xl">
                Sve važno pre poručivanja.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-7 text-[#6D665B]">
                Pročitajte deklaraciju i uputstvo proizvođača. Za pitanja o terapiji i kombinovanju preparata obratite se farmaceutu ili lekaru.
              </p>
            </div>
            <div className="border-t border-[#E7DED1]">
              <InfoSection title="Opis proizvoda" text={product.description} open />
              <InfoSection title="Način upotrebe" text={product.usage} />
              <InfoSection title="Upozorenja i napomene" text={product.notes} warning />
            </div>
          </section>

          <Separator className="my-12" />
          <h2 className="text-3xl font-light tracking-[-0.04em] text-[#1F2A44]">Povezani proizvodi</h2>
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

function TrustLine({ icon: Icon, text }: { icon: typeof Truck; text: string }) {
  return (
    <span className="flex items-center gap-3 py-1.5">
      <Icon className="h-4 w-4 shrink-0 text-[#6F8F72]" />
      {text}
    </span>
  );
}

function InfoSection({ title, text, open = false, warning = false }: { title: string; text: string; open?: boolean; warning?: boolean }) {
  return (
    <details className="group border-b border-[#E7DED1] py-5" open={open}>
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-[#1F2A44]">
        <span className="flex items-center gap-3">
          {warning ? <ShieldAlert className="h-4 w-4 text-[#B8892F]" /> : <CheckCircle2 className="h-4 w-4 text-[#6F8F72]" />}
          {title}
        </span>
        <span className="text-xl font-light text-[#6F8F72] transition group-open:rotate-45">+</span>
      </summary>
      <p className="max-w-3xl pt-4 text-sm leading-7 text-[#6D665B]">{text}</p>
    </details>
  );
}
