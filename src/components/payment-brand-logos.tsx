import Image from "next/image";
import type { ReactNode } from "react";

export function PaymentBrandLogos({
  compact = false,
  className = "",
}: {
  compact?: boolean;
  className?: string;
}) {
  const stripClass = compact ? "gap-x-2 gap-y-2" : "gap-x-2.5 gap-y-2";
  const groupFrameClass = compact ? "border border-[#CFCFCF] bg-white px-2 py-1.5" : "border border-[#CFCFCF] bg-white px-3 py-2";
  const firstGroupClass = compact ? "gap-x-1" : "gap-x-1.5";
  const secondGroupClass = compact ? "gap-x-1.5" : "gap-x-2";
  const firstCardMarkClass = compact ? "h-[18px] w-auto object-contain" : "h-5 w-auto object-contain";
  const firstSecurityMarkClass = compact ? "h-[18px] w-auto object-contain" : "h-5 w-auto object-contain";
  const firstSquareMarkClass = compact ? "h-5 w-5 object-contain" : "h-6 w-6 object-contain";
  const cardMarkClass = compact ? "h-6 w-auto object-contain" : "h-7 w-auto object-contain";
  const payspotClass = compact ? "h-6 w-auto" : "h-7 w-auto";
  const squareMarkClass = compact ? "h-7 w-7 object-contain" : "h-8 w-8 object-contain";

  return (
    <div
      className={`inline-flex max-w-full flex-wrap items-center ${stripClass} ${className}`}
      aria-label="Podrzani nacini placanja"
    >
      <span className={`inline-flex items-center ${groupFrameClass} ${firstGroupClass}`}>
        <PaymentLink href="https://www.mastercard.rs/" label="Mastercard">
          <Image src="/payments/mastercard.png" alt="Mastercard" width={45} height={34} className={firstCardMarkClass} />
        </PaymentLink>
        <PaymentLink href="https://www.mastercard.rs/sr-rs/korisnici/pronadji-karticu.html" label="Maestro">
          <Image src="/payments/maestro.png" alt="Maestro" width={189} height={54} className={firstSecurityMarkClass} />
        </PaymentLink>
        <PaymentLink href="https://www.visa.com.rs/" label="Visa">
          <Image src="/payments/visa.png" alt="Visa" width={78} height={34} className={firstCardMarkClass} />
        </PaymentLink>
        <PaymentLink href="https://www.dinacard.nbs.rs/" label="DinaCard">
          <Image src="/payments/dinacard.png" alt="DinaCard" width={56} height={34} className={firstCardMarkClass} />
        </PaymentLink>
        <PaymentLink href="https://ips.nbs.rs/" label="IPS Skeniraj">
          <Image src="/payments/ips.png" alt="IPS Skeniraj" width={95} height={95} className={firstSquareMarkClass} />
        </PaymentLink>
        <PaymentLink href="https://pay.google.com/" label="Google Pay">
          <Image src="/payments/google-pay-mark.svg" alt="Google Pay" width={100} height={40} className={firstSecurityMarkClass} />
        </PaymentLink>
        <PaymentLink href="https://www.apple.com/apple-pay/" label="Apple Pay">
          <Image src="/payments/apple-pay-mark.svg" alt="Apple Pay" width={100} height={40} className={firstSecurityMarkClass} />
        </PaymentLink>
      </span>

      <span className={`inline-flex items-center ${groupFrameClass} ${secondGroupClass}`}>
        <PaymentLink href="https://payspot.rs/" label="PaySpot">
          <Image src="/payments/payspot-official.svg" alt="PaySpot" width={1205} height={448} className={payspotClass} />
        </PaymentLink>
        <PaymentLink href="https://www.raiffeisenbank.rs/" label="Raiffeisen Bank">
          <Image src="/payments/raiffeisen-bank.png" alt="Raiffeisen Bank" width={96} height={34} className={cardMarkClass} />
        </PaymentLink>
        <PaymentLink href="https://www.mastercard.rs/sr-rs/korisnici/podrska/sigurnost-i-bezbednost/identity-check.html" label="Mastercard Identity Check">
          <span className="inline-flex h-7 items-center gap-1 border border-[#D7D7D7] bg-white px-1.5 text-[10px] font-medium leading-none text-[#7A746B]">
            <Image src="/payments/mastercard.png" alt="" width={45} height={34} className="h-4 w-auto object-contain" />
            ID Check
          </span>
        </PaymentLink>
        <PaymentLink href="https://www.visa.com.rs/pay-with-visa/security-and-assistance/protected-everywhere.html" label="Visa Secure">
          <Image src="/payments/visa-secure.png" alt="Visa Secure" width={198} height={198} className={squareMarkClass} />
        </PaymentLink>
      </span>
    </div>
  );
}

function PaymentLink({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" aria-label={label} className="inline-flex items-center transition hover:opacity-75">
      {children}
    </a>
  );
}
