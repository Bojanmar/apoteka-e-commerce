import Image from "next/image";
import type { ReactNode } from "react";

export function PaymentBrandLogos({
  compact = false,
  className = "",
}: {
  compact?: boolean;
  className?: string;
}) {
  const stripClass = compact ? "gap-x-1.5 gap-y-1.5 px-2 py-1.5" : "gap-x-2 gap-y-1.5 px-3 py-2";
  const cardCropClass = compact ? "h-[18px] w-[116px]" : "h-[22px] w-[146px]";
  const cardCropImageClass = compact ? "h-full w-[174px] max-w-none -translate-x-[42px]" : "h-full w-[214px] max-w-none -translate-x-[62px]";
  const bankCropClass = compact ? "h-[18px] w-[78px]" : "h-[22px] w-[98px]";
  const payspotClass = compact ? "h-6 w-auto" : "h-7 w-auto";
  const smallMarkClass = compact ? "h-6 w-auto" : "h-7 w-auto";
  const squareMarkClass = compact ? "h-7 w-7 object-contain" : "h-8 w-8 object-contain";

  return (
    <div
      className={`inline-flex max-w-full flex-wrap items-center border border-[#CFCFCF] bg-white ${stripClass} ${className}`}
      aria-label="Podrzani nacini placanja"
    >
      <PaymentLink href="https://www.raiffeisenbank.rs/" label="Visa, Mastercard i DinaCard">
        <LogoCrop className={cardCropClass} imageClassName={cardCropImageClass} alt="Visa, Mastercard i DinaCard" />
      </PaymentLink>
      <PaymentLink href="https://ips.nbs.rs/" label="IPS Skeniraj">
        <Image src="/payments/ips.png" alt="IPS Skeniraj" width={95} height={95} className={squareMarkClass} />
      </PaymentLink>
      <PaymentLink href="https://pay.google.com/" label="Google Pay">
        <Image src="/payments/google-pay-mark.svg" alt="Google Pay" width={100} height={40} className={smallMarkClass} />
      </PaymentLink>
      <PaymentLink href="https://www.apple.com/apple-pay/" label="Apple Pay">
        <Image src="/payments/apple-pay-mark.svg" alt="Apple Pay" width={100} height={40} className={smallMarkClass} />
      </PaymentLink>
      <PaymentLink href="https://payspot.rs/" label="PaySpot">
        <Image src="/payments/payspot-official.svg" alt="PaySpot" width={1205} height={448} className={payspotClass} />
      </PaymentLink>
      <PaymentLink href="https://www.raiffeisenbank.rs/" label="Raiffeisen Bank">
        <LogoCrop className={bankCropClass} imageClassName="h-full w-[174px] max-w-none object-cover object-left" alt="Raiffeisen Bank" />
      </PaymentLink>
      <PaymentLink href="https://www.mastercard.rs/sr-rs/korisnici/podrska/sigurnost-i-bezbednost/identity-check.html" label="Mastercard Identity Check">
        <Image src="/payments/mastercard-id-check.png" alt="Mastercard Identity Check" width={189} height={54} className={smallMarkClass} />
      </PaymentLink>
      <PaymentLink href="https://www.visa.com.rs/pay-with-visa/security-and-assistance/protected-everywhere.html" label="Visa Secure">
        <Image src="/payments/visa-secure.png" alt="Visa Secure" width={198} height={198} className={squareMarkClass} />
      </PaymentLink>
    </div>
  );
}

function LogoCrop({ className, imageClassName, alt }: { className: string; imageClassName: string; alt: string }) {
  return (
    <span className={`relative inline-flex shrink-0 overflow-hidden ${className}`}>
      <Image src="/payments/payspot-card-brands.png" alt={alt} width={332} height={42} className={imageClassName} />
    </span>
  );
}

function PaymentLink({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" aria-label={label} className="inline-flex items-center transition hover:opacity-75">
      {children}
    </a>
  );
}
