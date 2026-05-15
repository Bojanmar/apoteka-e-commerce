import Link from "next/link";
import { Separator } from "@/components/ui/separator";

const formatter = new Intl.NumberFormat("sr-RS");

export function CartSummary({ checkout = false }: { checkout?: boolean }) {
  const subtotal = 3889;
  const delivery = 390;
  const total = subtotal + delivery;

  return (
    <div className="rounded-[2rem] border border-emerald-950/10 bg-white p-6">
      <h2 className="text-xl font-semibold tracking-tight text-slate-950">Pregled porudžbine</h2>
      <div className="mt-6 grid gap-3 text-sm">
        <div className="flex justify-between text-slate-600"><span>Međuzbir</span><span>{formatter.format(subtotal)} RSD</span></div>
        <div className="flex justify-between text-slate-600"><span>Dostava</span><span>{formatter.format(delivery)} RSD</span></div>
        <div className="flex justify-between text-emerald-700"><span>Ušteda</span><span>310 RSD</span></div>
      </div>
      <Separator className="my-5" />
      <div className="flex items-center justify-between text-lg font-semibold text-slate-950">
        <span>Ukupno</span>
        <span>{formatter.format(total)} RSD</span>
      </div>
      <p className="mt-3 text-xs leading-5 text-slate-500">Cena je informativna za demo. Finalni trošak se potvrđuje u koraku plaćanja.</p>
      {!checkout ? (
        <Link href="/placanje" className="mt-6 inline-flex h-10 w-full items-center justify-center rounded-full bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800">
          Nastavi na plaćanje
        </Link>
      ) : null}
    </div>
  );
}
