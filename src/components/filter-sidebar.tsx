import { categories } from "@/data/categories";
import { CheckboxLine } from "@/components/form-pieces";

export function FilterSidebar() {
  return (
    <aside className="rounded-[2rem] border border-emerald-950/10 bg-white p-5">
      <div>
        <p className="font-semibold text-slate-950">Kategorije</p>
        <div className="mt-4 grid gap-3">
          {categories.slice(0, 7).map((category) => (
            <CheckboxLine key={category.id} label={category.name} count={category.productCount} />
          ))}
        </div>
      </div>
      <div className="mt-8 border-t border-emerald-950/10 pt-6">
        <p className="font-semibold text-slate-950">Filteri</p>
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
