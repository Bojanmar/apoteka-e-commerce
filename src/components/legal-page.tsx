import { PageShell } from "@/components/page-shell";
import type { ReactNode } from "react";

type LegalSection = {
  title: string;
  paragraphs: ReactNode[];
};

export function LegalPage({
  eyebrow,
  title,
  intro,
  action,
  sections,
  showMedicalDisclaimer = true,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  action?: ReactNode;
  sections: LegalSection[];
  showMedicalDisclaimer?: boolean;
}) {
  return (
    <PageShell>
      <section className="bg-[#FBF8F4] px-4 py-10 md:px-6 md:py-14">
        <div className="mx-auto max-w-4xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#6F8F72]">{eyebrow}</p>
          <h1 className="mt-4 text-4xl font-light tracking-[-0.05em] text-[#1F2A44] md:text-5xl">{title}</h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-[#6D665B]">{intro}</p>
          {action ? <div className="mt-6">{action}</div> : null}

          <div className="mt-8 divide-y divide-[#ECE6DD] border-y border-[#ECE6DD] bg-[#FDFCF8]">
            {sections.map((section) => (
              <article key={section.title} className="px-4 py-6 md:px-6">
                <h2 className="text-xl font-medium tracking-[-0.03em] text-[#1F2A44]">{section.title}</h2>
                <div className="mt-4 grid gap-3 break-words text-sm leading-7 text-[#6D665B] [overflow-wrap:anywhere]">
                  {section.paragraphs.map((paragraph, index) => (
                    <p key={`${section.title}-${index}`}>{paragraph}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>

          {showMedicalDisclaimer ? (
            <p className="mt-6 text-xs leading-6 text-[#7A746B]">
              Informacije na sajtu nisu zamena za savet lekara ili farmaceuta. Za pitanja o terapiji, kontraindikacijama i
              pravilnoj upotrebi proizvoda obratite se farmaceutu ili lekaru.
            </p>
          ) : null}
        </div>
      </section>
    </PageShell>
  );
}
