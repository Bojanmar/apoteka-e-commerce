import type { ReactNode } from "react";
import { Footer } from "@/components/footer";
import { Header, TrustStrip } from "@/components/header";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main className="flex-1">{children}</main>
      <TrustStrip />
      <Footer />
    </>
  );
}
