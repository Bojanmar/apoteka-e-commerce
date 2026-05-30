import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Minus, Plus, ShieldAlert, Truck } from "lucide-react";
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
      images: product.image ? [{ url: absoluteUrl(product.image), alt: product.name }] : [{ url: "/logo1.jpg", alt: "Apoteka Kalitea" }],
    },
    twitter: {
      card: "summary_large_image",
      title: product.name,
      description,
      images: product.image ? [absoluteUrl(product.image)] : ["/logo1.jpg"],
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
    image: product.image ? absoluteUrl(product.image) : absoluteUrl("/logo1.jpg"),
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
          <Link href="/proizvodi" className="text-sm font-medium text-[#6F8F72]">Nazad na proizvode</Link>
          <div className="mt-5 grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
            <div className={`relative grid min-h-[360px] place-items-center border border-[#ECE6DD] bg-gradient-to-br ${product.imageTone} p-6`}>
              {product.image ? (
                <Image
                  src={product.image}
                  alt={product.name}
                  width={520}
                  height={520}
                  priority
                  className="max-h-[330px] w-full object-contain mix-blend-multiply"
                />
              ) : (
                <div className="h-72 w-52 rounded-[2rem] border border-white/80 bg-white/75 shadow-sm backdrop-blur" />
              )}
            </div>
            <div className="border border-[#ECE6DD] bg-[#FDFCF8] p-5 md:p-6">
              <div className="flex flex-wrap gap-2">
                <Badge className="rounded-none bg-[#EEF1E8] text-[#6F8F72] shadow-none">{product.category}</Badge>
                <Badge variant="outline" className="rounded-none border-[#ECE6DD]">{product.available ? "Dostupno" : "Trenutno nedostupno"}</Badge>
              </div>
              <p className="mt-6 text-sm font-medium uppercase tracking-[0.2em] text-[#6F8F72]">{product.brand}</p>
              <h1 className="mt-3 text-3xl font-light tracking-[-0.05em] text-[#1F2A44] md:text-5xl">{product.name}</h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-[#6D665B]">{product.description}</p>
              <div className="mt-8 flex items-end gap-3">
                <p className="text-3xl font-light text-[#1F2A44]">{formatter.format(product.price)} RSD</p>
                {product.oldPrice ? <p className="pb-1 text-[#6D665B] line-through">{formatter.format(product.oldPrice)} RSD</p> : null}
              </div>
              {product.unitPrice ? <p className="mt-2 text-sm text-[#6D665B]">{product.unitPrice}</p> : null}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <div className="flex h-13 w-36 items-center justify-between border border-[#ECE6DD] px-4">
                  <button aria-label="Smanji količinu"><Minus className="h-4 w-4" /></button>
                  <span className="font-semibold">1</span>
                  <button aria-label="Povećaj količinu"><Plus className="h-4 w-4" /></button>
                </div>
                <AddToCartButton product={product} className="h-13 flex-1" />
              </div>
              <div className="mt-6 grid gap-3 text-sm text-[#6D665B] sm:grid-cols-2">
                <span className="flex items-center gap-2 bg-[#EEF1E8] p-3"><Truck className="h-4 w-4 text-[#6F8F72]" /> Dostava na adresu</span>
                <span className="flex items-center gap-2 bg-[#EEF1E8] p-3"><ShieldAlert className="h-4 w-4 text-[#6F8F72]" /> Proverite napomene</span>
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            <InfoCard title="Opis proizvoda" text={product.description} />
            <InfoCard title="Način upotrebe" text={product.usage} />
            <InfoCard title="Upozorenja i napomene" text={product.notes} />
          </div>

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

function InfoCard({ title, text }: { title: string; text: string }) {
  return (
    <section className="border border-[#ECE6DD] bg-[#FDFCF8] p-6">
      <h2 className="font-medium text-[#1F2A44]">{title}</h2>
      <p className="mt-3 text-sm leading-7 text-[#6D665B]">{text}</p>
    </section>
  );
}
