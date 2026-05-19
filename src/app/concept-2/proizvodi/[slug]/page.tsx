import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ConceptCartButton } from "@/components/concept-2/concept-cart-button";
import { ConceptShell } from "@/components/concept-2/concept-shell";
import { ConceptProductTile } from "@/components/concept-2/concept-product-tile";
import { conceptProducts, getConceptProduct } from "@/data/concept2";

const formatter = new Intl.NumberFormat("sr-RS");

export function generateStaticParams() {
  return conceptProducts.map((product) => ({ slug: product.slug }));
}

export default async function ConceptProductDetailPage({ params }: PageProps<"/concept-2/proizvodi/[slug]">) {
  const { slug } = await params;
  const product = getConceptProduct(slug);

  if (!product) {
    notFound();
  }

  const related = conceptProducts.filter((item) => item.id !== product.id && item.category === product.category).slice(0, 4);

  return (
    <ConceptShell>
      <section className="px-5 pb-16 pt-24 md:px-10 md:pb-24 md:pt-28">
        <div className="mx-auto max-w-[1680px]">
          <Link href="/concept-2/proizvodi" className="text-[11px] uppercase tracking-[0.24em] text-black/50 transition hover:text-black">
            Nazad na proizvode
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1.18fr)_minmax(380px,0.82fr)] lg:gap-16">
            <div className="grid gap-5 md:grid-cols-2">
              <div className="relative aspect-[4/5] bg-[#efeee9] md:col-span-2">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  priority
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className="object-contain p-12 mix-blend-multiply md:p-20"
                />
              </div>
              <div className="relative aspect-[4/5] bg-[#efeee9]">
                <Image src={product.image} alt={`${product.name} detalj pakovanja`} fill sizes="50vw" className="object-contain p-12 mix-blend-multiply" />
              </div>
              <div className="relative aspect-[4/5] bg-[#e8e6df]">
                <Image src="/images/hero-pharmacy.jpg" alt="Wellness apotekarska rutina" fill sizes="50vw" className="object-cover" />
              </div>
            </div>

            <aside className="lg:sticky lg:top-28 lg:self-start">
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#315c45]">{product.brand}</p>
              <h1 className="mt-4 text-4xl font-light leading-[1.02] tracking-[-0.04em] md:text-6xl">{product.name}</h1>
              <p className="mt-5 max-w-md text-sm leading-7 text-black/58">{product.short}</p>
              <p className="mt-8 text-xl font-normal">{formatter.format(product.price)} RSD</p>
              <p className="mt-2 text-sm text-black/45">{product.size}</p>

              <ConceptCartButton product={product} className="mt-8 w-full" />

              <div className="mt-10 border-t border-black/10">
                <DetailSection title="Opis">{product.description}</DetailSection>
                <DetailSection title="Upotreba">{product.usage}</DetailSection>
                <DetailSection title="Napomene">{product.notes}</DetailSection>
                <DetailSection title="Dostava">
                  Dostava se prikazuje u procesu plaćanja. Za proizvode koji zahtevaju poseban savet, preporučujemo konsultaciju sa farmaceutom pre poručivanja.
                </DetailSection>
              </div>
            </aside>
          </div>

          {related.length ? (
            <section className="mt-20 border-t border-black/10 pt-12 md:mt-28 md:pt-16">
              <div className="mb-10 flex items-end justify-between">
                <h2 className="text-3xl font-light tracking-[-0.03em] md:text-5xl">Iz iste selekcije</h2>
                <Link href="/concept-2/proizvodi" className="text-[11px] uppercase tracking-[0.24em] text-black/50 transition hover:text-black">
                  Sve
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-4 md:gap-x-6">
                {related.map((item) => (
                  <ConceptProductTile key={item.id} product={item} />
                ))}
              </div>
            </section>
          ) : null}
        </div>
      </section>
    </ConceptShell>
  );
}

function DetailSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details className="group border-b border-black/10 py-5" open={title === "Opis"}>
      <summary className="flex cursor-pointer list-none items-center justify-between text-[11px] uppercase tracking-[0.24em] text-black">
        {title}
        <span className="text-base font-light transition duration-200 group-open:rotate-45">+</span>
      </summary>
      <p className="pt-4 text-sm leading-7 text-black/58">{children}</p>
    </details>
  );
}
