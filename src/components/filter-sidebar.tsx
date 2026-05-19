import { categories } from "@/data/categories";
import { CheckboxLine } from "@/components/form-pieces";

export function FilterSidebar() {
  return (
    <aside className="rounded-[2rem] border border-[#D8CDBB] bg-[#FBF8F1] p-5">
      <div>
        <p className="font-semibold text-[#1F2A44]">Kategorije</p>
        <div className="mt-4 grid gap-4">
          {categories.map((category) => (
            <div key={category.id} className="border-b border-[#D8CDBB]/70 pb-4 last:border-b-0 last:pb-0">
              <CheckboxLine label={category.name} count={category.productCount} />
              {category.subcategories?.length ? (
                <div className="mt-3 grid gap-2 pl-7">
                  {category.subcategories.map((subcategory) => (
                    <CheckboxLine key={subcategory} label={subcategory} />
                  ))}
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </div>
      <div className="mt-8 border-t border-[#D8CDBB] pt-6">
        <p className="font-semibold text-[#1F2A44]">Filteri</p>
        <div className="mt-4 grid gap-3">
          <CheckboxLine label="Na akciji" />
          <CheckboxLine label="Dostupno online" />
          <CheckboxLine label="Preporuka farmaceuta" />
          <CheckboxLine label="Novo u ponudi" />
        </div>
      </div>
    </aside>
  );
}
