import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { logoutAdmin } from "@/app/admin/actions";
import { requireAdmin } from "@/lib/admin-auth";

const navItems = [
  { label: "Dashboard", href: "/admin" },
  { label: "Proizvodi", href: "/admin/products" },
  { label: "Porudžbine", href: "/admin/orders" },
  { label: "Sync", href: "/admin/sync" },
  { label: "Podešavanja", href: "/admin/settings" },
];

export async function AdminShell({ children }: { children: ReactNode }) {
  await requireAdmin();

  return (
    <main className="min-h-screen bg-[#FBF8F4] text-[#1F2A44]">
      <header className="sticky top-0 z-[120] border-b border-[#ECE6DD] bg-[#FDFCF8]/95 backdrop-blur-xl shadow-[0_10px_24px_rgba(31,42,68,0.04)]">
        <div className="mx-auto flex max-w-[1480px] flex-col gap-4 px-5 py-4 md:flex-row md:items-center md:justify-between md:px-6">
          <div>
            <Image src="/logo-transparent.png" alt="Kalitea plus logo" width={150} height={86} className="mb-2 h-10 w-[132px] object-contain object-left" />
            <h1 className="text-2xl font-light tracking-[-0.04em]">Admin panel</h1>
          </div>
          <nav className="flex flex-wrap items-center gap-4 text-[11px] font-medium uppercase tracking-[0.18em]">
            <Link href="/" className="inline-flex items-center gap-2 border border-[#ECE6DD] px-3 py-2 text-[#6D665B] transition hover:border-[#6F8F72] hover:text-[#1F2A44]">
              <ArrowLeft className="h-3.5 w-3.5 text-[#6F8F72]" />
              Sajt
            </Link>
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="transition hover:text-[#6F8F72]">
                {item.label}
              </Link>
            ))}
            <form action={logoutAdmin}>
              <button type="submit" className="text-[#6D665B] transition hover:text-[#1F2A44]">
                Odjava
              </button>
            </form>
          </nav>
        </div>
      </header>
      <div className="mx-auto max-w-[1480px] px-5 py-8 md:px-6">{children}</div>
    </main>
  );
}
