import Image from "next/image";
import Link from "next/link";
import { ConceptShell } from "@/components/concept-2/concept-shell";
import { ConceptProductTile } from "@/components/concept-2/concept-product-tile";
import { conceptArticles, conceptCollections, conceptMainCategories, conceptProducts } from "@/data/concept2";
import { cn } from "@/lib/utils";

export default function ConceptTwoHome() {
  const featuredProducts = conceptProducts.filter((product) => product.featured);

  return (
    <ConceptShell>
      <section className="relative min-h-screen overflow-hidden bg-[#efeee9]">
        <Image
          src="/images/hero-target.png"
          alt="Apotekarski proizvodi u mirnom enterijeru"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[70%_50%]"
        />
        <div className="absolute inset-0 bg-[#f8f7f3]/58" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#f8f7f3]/94 via-[#f8f7f3]/64 to-[#f8f7f3]/16" />
        <div className="relative z-10 flex min-h-screen items-end px-5 pb-16 pt-28 md:px-10 md:pb-20">
          <div className="max-w-[720px]">
            <p className="text-[11px] uppercase tracking-[0.32em] text-black/60">Koncept 2 / suplementacija i apoteka</p>
            <h1 className="mt-5 text-[42px] font-light leading-[1.02] tracking-[-0.04em] text-black md:text-[70px] lg:text-[88px]">
              Suplementi za svaki dan.
              <span className="block">Apoteka, mirnije</span>
            </h1>
            <Link
              href="/concept-2/proizvodi"
              className="mt-8 inline-flex border-b border-black pb-1 text-[11px] uppercase tracking-[0.24em] text-black transition duration-200 hover:border-[#315c45] hover:text-[#315c45]"
            >
              Pogledaj proizvode
            </Link>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-[1680px]">
          <div className="mb-10 flex items-end justify-between gap-8">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#315c45]">Glavne grupe</p>
              <h2 className="mt-3 max-w-3xl text-3xl font-light tracking-[-0.03em] md:text-5xl">
                Suplementacija u prvom planu, sa jasnim apotekarskim grupama.
              </h2>
            </div>
            <Link href="/concept-2/proizvodi" className="hidden text-[11px] uppercase tracking-[0.24em] text-black/60 transition hover:text-black md:block">
              Sve kolekcije
            </Link>
          </div>

          <div className="mt-6 grid border-y border-black/10 md:grid-cols-7">
            {conceptMainCategories.map((category) => (
              <Link
                key={category.name}
                href={category.href}
                className="group border-b border-black/10 py-5 md:border-b-0 md:border-r md:px-4 md:last:border-r-0"
              >
                <p className="text-[10px] uppercase tracking-[0.2em] text-black transition group-hover:text-[#315c45]">{category.name}</p>
                <p className="mt-3 line-clamp-2 text-xs leading-5 text-black/45">{category.subcategories.slice(0, 2).join(" / ")}</p>
              </Link>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-6 md:gap-5">
            {conceptCollections.map((collection, index) => (
              <Link
                key={collection.title}
                href={collection.href}
                className={cn(
                  "group relative min-h-[360px] overflow-hidden bg-[#eceae4] md:min-h-[520px]",
                  index < 2 ? "md:col-span-3" : "md:col-span-2"
                )}
              >
                <Image
                  src={collection.image}
                  alt={collection.title}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className={cn(
                    "object-contain p-12 transition duration-500 group-hover:scale-[1.035]",
                    collection.align === "center" ? "object-cover p-0 opacity-90" : "mix-blend-multiply"
                  )}
                />
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                  <p className="text-[10px] uppercase tracking-[0.28em] text-black/45">{collection.label}</p>
                  <h3 className="mt-3 text-2xl font-light tracking-[-0.03em] text-black md:text-4xl">{collection.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-16 md:px-10 md:pb-24">
        <div className="mx-auto max-w-[1680px]">
          <div className="mb-10 grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#315c45]">Izdvojeni proizvodi</p>
              <h2 className="mt-3 text-3xl font-light tracking-[-0.03em] md:text-5xl">Minimalna selekcija za svakodnevnu rutinu.</h2>
            </div>
            <Link href="/concept-2/proizvodi" className="text-[11px] uppercase tracking-[0.24em] text-black/60 transition hover:text-black">
              Pogledaj sve
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-4 md:gap-x-6">
            {featuredProducts.map((product, index) => (
              <ConceptProductTile key={product.id} product={product} priority={index < 2} />
            ))}
          </div>
        </div>
      </section>

      <section id="saveti" className="border-t border-black/10 px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-[1680px]">
          <div className="grid gap-10 md:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#315c45]">Saveti</p>
              <h2 className="mt-3 text-3xl font-light tracking-[-0.03em] md:text-5xl">Kratki apotekarski saveti za sigurniji izbor.</h2>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              {conceptArticles.map((article) => (
                <article key={article.title} className="group">
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#efeee9]">
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      sizes="(min-width: 768px) 25vw, 100vw"
                      className="object-cover transition duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="mt-5 text-[10px] uppercase tracking-[0.24em] text-[#315c45]">{article.category} / {article.readTime}</p>
                  <h3 className="mt-3 text-xl font-light leading-tight tracking-[-0.02em]">{article.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-black/55">{article.excerpt}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </ConceptShell>
  );
}
