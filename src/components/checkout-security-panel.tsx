import { LockKeyhole, ShieldCheck } from "lucide-react";
import { PaymentBrandLogos } from "@/components/payment-brand-logos";

export function CheckoutSecurityPanel() {
  return (
    <aside className="border border-[#ECE6DD] bg-[#FDFCF8]/70 p-5 shadow-[0_14px_38px_rgba(76,61,43,0.035)]" aria-label="Sigurno plaćanje">
      <div className="flex items-start gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EEF1E8] text-[#6F8F72]">
          <ShieldCheck className="h-4 w-4" />
        </span>
        <div>
          <p className="text-[12px] font-semibold text-[#1F2A44]">Sigurna kupovina</p>
          <p className="mt-1 text-[11px] leading-5 text-[#7A746B]">
            Kartični podaci unose se na zaštićenoj stranici banke. IPS plaćanje potvrđujete u aplikaciji mobilnog bankarstva.
          </p>
        </div>
      </div>
      <div className="mt-4 border-y border-[#ECE6DD] py-4">
        <PaymentBrandLogos showSecurity className="justify-center gap-x-3 gap-y-3 opacity-75 grayscale-[20%]" />
      </div>
      <p className="mt-4 flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.14em] text-[#7A746B]">
        <LockKeyhole className="h-3.5 w-3.5 text-[#B8892F]" />
        Zaštićena obrada podataka
      </p>
    </aside>
  );
}
