import Image from "next/image";

export function PaymentBrandLogos({
  showSecurity = false,
  className = "",
}: {
  showSecurity?: boolean;
  className?: string;
}) {
  return (
    <div className={`flex flex-wrap items-center gap-4 ${className}`}>
      <Image
        src="/payments/payspot-card-brands.png"
        alt="Raiffeisen Bank, Visa, Mastercard i DinaCard"
        width={332}
        height={42}
        className="h-auto w-[240px] max-w-full"
      />
      <Image
        src="/payments/apple-pay-mark.svg"
        alt="Apple Pay"
        width={100}
        height={40}
        className="h-8 w-auto"
      />
      <Image
        src="/payments/google-pay-mark.svg"
        alt="Google Pay"
        width={100}
        height={40}
        className="h-8 w-auto"
      />
      {showSecurity ? (
        <>
          <Image
            src="/payments/visa-secure.png"
            alt="Visa Secure"
            width={198}
            height={198}
            className="h-12 w-12 object-contain"
          />
          <Image
            src="/payments/mastercard-id-check.png"
            alt="Mastercard Identity Check"
            width={189}
            height={54}
            className="h-auto w-[126px]"
          />
        </>
      ) : null}
    </div>
  );
}
