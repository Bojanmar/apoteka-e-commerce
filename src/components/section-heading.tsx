type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
};

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      {eyebrow ? <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#6F8F72]">{eyebrow}</p> : null}
      <h2 className="mt-3 text-3xl font-light tracking-[-0.05em] text-[#1F2A44] md:text-5xl">{title}</h2>
      {description ? <p className="mt-4 text-sm leading-7 text-[#6D665B] md:text-base">{description}</p> : null}
    </div>
  );
}
