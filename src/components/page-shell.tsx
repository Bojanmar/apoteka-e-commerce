import type { ReactNode } from "react";
import { Footer } from "@/components/footer";
import { Header, TrustStrip } from "@/components/header";

type ShellCategory = {
  name: string;
  count?: number;
};

export function PageShell({ children, catalogCategories }: { children: ReactNode; catalogCategories?: ShellCategory[] }) {
  return (
    <>
      <Header catalogCategories={catalogCategories} />
      <main className="flex-1">{children}</main>
      <TrustStrip />
      <Footer />
    </>
  );
}
