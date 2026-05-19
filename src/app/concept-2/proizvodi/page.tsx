import Link from "next/link";
import { ConceptShell } from "@/components/concept-2/concept-shell";
import { ConceptProductTile } from "@/components/concept-2/concept-product-tile";
import { conceptCategories, conceptMainCategories, conceptProducts } from "@/data/concept2";
import { cn } from "@/lib/utils";

type ConceptProductsPageProps = {
  searchParams?: Promise<{ category?: string; subcategory?: string; sort?: string }>;
};

export default async function ConceptProductsPage({ searchParams }: ConceptProductsPageProps) {
  const params = await searchParams;
  const activeCategory = params?.category ?? "Sve";
  const activeSubcategory = params?.subcategory;
  const activeMainCategory = conceptMainCategories.find((category) => category.name === activeCategory);
  const filteredProducts =
    activeCategory === "Sve"
      ? conceptProducts
      : conceptProducts.filter((product) => {
          if (product.category !== activeCategory) return false;
          if (activeSubcategory) return product.subcategory === activeSubcategory;
          return true;
        });

  return (
    <ConceptShell>
      <section className="px-5 pb-16 pt-28 md:px-10 md:pb-24 md:pt-36">
        <div className="mx-auto max-w-[1680px]">
          <div className="grid gap-8 border-b border-black/10 pb-10 md:grid-cols-[0.9fr_1.1fr] md:items-end">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#315c45]">Izbor proizvoda</p>
              <h1 className="mt-4 max-w-3xl text-5xl font-light leading-[0.96] tracking-[-0.05em] md:text-7xl">
                Suplementacija, jasno sortirana.
              </h1>
            </div>
            <p className="max-w-xl text-sm leading-7 text-black/55 md:ml-auto">
              Fokus je na dodacima ishrani, probioticima, vitaminima i pažljivo odabranim apotekarskim grupama. Bez medicinskih obećanja, sa jasnim informacijama i mirnim ritmom kupovine.
            </p>
          </div>

          <div className="sticky top-16 z-20 -mx-5 mt-0 border-b border-black/10 bg-[#f8f7f3]/92 px-5 py-4 backdrop-blur-md md:top-20 md:-mx-10 md:px-10">
            <div className="mx-auto flex max-w-[1680px] items-center gap-4 overflow-x-auto text-[11px] uppercase tracking-[0.22em]">
              {conceptCategories.map((category) => (
                <Link
                  key={category}
                  href={category === "Sve" ? "/concept-2/proizvodi" : `/concept-2/proizvodi?category=${encodeURIComponent(category)}`}
                  className={cn(
                    "shrink-0 text-black/45 transition duration-200 hover:text-black",
                    activeCategory === category && "text-black"
                  )}
                >
                  {category}
                </Link>
              ))}
              <span className="ml-auto hidden shrink-0 text-black/40 md:block">{filteredProducts.length} proizvoda / Preporučeno</span>
            </div>
          </div>

          {activeMainCategory ? (
            <section className="mt-10 grid gap-8 border-b border-black/10 pb-10 lg:grid-cols-[320px_1fr]">
              <div>
                <p className="text-[11px] uppercase tracking-[0.28em] text-[#315c45]">{activeMainCategory.name}</p>
                <p className="mt-4 text-sm leading-7 text-black/55">{activeMainCategory.description}</p>
              </div>
              <div className="grid gap-0 border-t border-black/10 sm:grid-cols-2 lg:grid-cols-3">
                {activeMainCategory.subcategories.map((subcategory) => (
                  <Link
                    key={subcategory}
                    href={`/concept-2/proizvodi?category=${encodeURIComponent(activeMainCategory.name)}&subcategory=${encodeURIComponent(subcategory)}`}
                    className={cn(
                      "flex min-h-14 items-center justify-between gap-4 border-b border-black/10 py-3 text-sm text-black/62 transition hover:text-black sm:px-4",
                      activeSubcategory === subcategory && "text-black"
                    )}
                  >
                    <span className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-black/55" />
                      {subcategory}
                    </span>
                    <span className="text-3xl font-light leading-none text-[#8fbd72]">+</span>
                  </Link>
                ))}
              </div>
            </section>
          ) : null}

          <div className="mt-12">
            {filteredProducts.length ? (
              <div className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
                {filteredProducts.map((product, index) => (
                  <ConceptProductTile key={product.id} product={product} priority={index < 4} />
                ))}
              </div>
            ) : (
              <div className="border border-black/10 p-8">
                <p className="text-[11px] uppercase tracking-[0.28em] text-[#315c45]">Nema proizvoda</p>
                <p className="mt-4 max-w-xl text-sm leading-7 text-black/55">
                  Ova podkategorija je trenutno prikazana kao struktura menija. Proizvodi se mogu dodati u sledećem koraku.
                </p>
                <Link href="/concept-2/proizvodi" className="mt-6 inline-flex border-b border-black pb-1 text-[11px] uppercase tracking-[0.24em]">
                  Prikaži sve
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>
    </ConceptShell>
  );
}
