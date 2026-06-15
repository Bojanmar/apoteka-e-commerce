import Image from "next/image";
import type { ReactNode } from "react";

export function PaymentBrandLogos({
  showSecurity = false,
  className = "",
}: {
  showSecurity?: boolean;
  className?: string;
}) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`} aria-label="Podržani načini plaćanja">
      <PaymentLink href="https://www.raiffeisenbank.rs/" label="Raiffeisen Bank, Visa, Mastercard i DinaCard">
        <Image src="/payments/payspot-card-brands.png" alt="Raiffeisen Bank, Visa, Mastercard i DinaCard" width={332} height={42} className="h-auto w-[240px] max-w-full" />
      </PaymentLink>
      <PaymentLink href="https://www.mastercard.rs/sr-rs/korisnici/pronadji-karticu.html" label="Maestro">
        <Image src="/payments/maestro.png" alt="Maestro" width={189} height={54} className="h-auto w-[112px]" />
      </PaymentLink>
      <PaymentLink href="https://payspot.rs/" label="PaySpot">
        <Image src="/payments/payspot-logo.svg" alt="PaySpot" width={1205} height={448} className="h-8 w-auto" />
      </PaymentLink>
      <PaymentLink href="https://ips.nbs.rs/" label="IPS Skeniraj">
        <Image src="/payments/ips.png" alt="IPS Skeniraj" width={95} height={95} className="h-8 w-8 object-contain" />
      </PaymentLink>
      <PaymentLink href="https://www.apple.com/apple-pay/" label="Apple Pay">
        <Image src="/payments/apple-pay-mark.svg" alt="Apple Pay" width={100} height={40} className="h-8 w-auto" />
      </PaymentLink>
      <PaymentLink href="https://pay.google.com/" label="Google Pay">
        <Image src="/payments/google-pay-mark.svg" alt="Google Pay" width={100} height={40} className="h-8 w-auto" />
      </PaymentLink>
      {showSecurity ? (
        <>
          <PaymentLink href="https://www.visa.com.rs/pay-with-visa/security-and-assistance/protected-everywhere.html" label="Visa Secure">
            <Image src="/payments/visa-secure.png" alt="Visa Secure" width={198} height={198} className="h-12 w-12 object-contain" />
          </PaymentLink>
          <PaymentLink href="https://www.mastercard.rs/sr-rs/korisnici/podrska/sigurnost-i-bezbednost/identity-check.html" label="Mastercard Identity Check">
            <Image src="/payments/mastercard-id-check.png" alt="Mastercard Identity Check" width={189} height={54} className="h-auto w-[126px]" />
          </PaymentLink>
        </>
      ) : null}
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
