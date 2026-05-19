import type { LucideIcon } from "lucide-react";

type TrustBadgeProps = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export function TrustBadge({ icon: Icon, title, description }: TrustBadgeProps) {
  return (
    <div className="border border-[#ECE6DD] bg-[#FDFCF8] p-5">
      <span className="grid h-11 w-11 place-items-center bg-[#EEF1E8] text-[#6F8F72]">
        <Icon className="h-5 w-5" />
      </span>
      <h3 className="mt-5 font-light text-[#1F2A44]">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-[#6D665B]">{description}</p>
    </div>
  );
}
