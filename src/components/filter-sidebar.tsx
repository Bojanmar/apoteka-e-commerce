import { categories } from "@/data/categories";
import { CheckboxLine } from "@/components/form-pieces";

function toTitleCase(value: string) {
  return value.toLowerCase().replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export function FilterSidebar({
  activeCategory,
  activeFilter,
  activeSubcategory,
}: {
  activeCategory?: string;
  activeFilter?: string;
  activeSubcategory?: string;
}) {
  return (
    <aside className="rounded-[2rem] border border-[#E4DCCF] bg-[#FBF8F1] p-5 shadow-[0_12px_34px_rgba(76,61,43,0.04)]">
      <div>
        <p className="font-semibold text-[#1F2A44]">Kategorije</p>
        <div className="mt-4 grid gap-2">
          <CheckboxLine label="Svi proizvodi" href="/proizvodi" active={!activeCategory && !activeFilter} />
          {categories.filter((category) => category.name !== "AKCIJE").map((category) => (
            <div key={category.id} className="border-b border-[#E9E0D3] pb-4 last:border-b-0 last:pb-0">
              <CheckboxLine
                label={toTitleCase(category.name)}
                count={category.productCount}
                href={`/proizvodi?category=${encodeURIComponent(category.name)}`}
                active={activeCategory === category.name}
              />
              {category.subcategories?.length ? (
                <div className="mt-3 grid gap-2 pl-7">
                  {category.subcategories.map((subcategory) => (
                    <CheckboxLine
                      key={subcategory}
                      label={subcategory}
                      href={`/proizvodi?category=${encodeURIComponent(category.name)}&subcategory=${encodeURIComponent(subcategory)}`}
                      active={activeCategory === category.name && activeSubcategory === subcategory}
                    />
                  ))}
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </div>
      <div className="mt-8 border-t border-[#E9E0D3] pt-6">
        <p className="font-semibold text-[#1F2A44]">Filteri</p>
        <div className="mt-4 grid gap-3">
          <CheckboxLine label="Na akciji" href="/proizvodi?filter=akcija" active={activeFilter === "akcija"} />
          <CheckboxLine label="Dostupno online" href="/proizvodi?filter=dostupno" active={activeFilter === "dostupno"} />
          <CheckboxLine label="Preporuka farmaceuta" href="/proizvodi?filter=preporuka" active={activeFilter === "preporuka"} />
          <CheckboxLine label="Novo u ponudi" href="/proizvodi?filter=novo" active={activeFilter === "novo"} />
        </div>
      </div>
    </aside>
  );
}
