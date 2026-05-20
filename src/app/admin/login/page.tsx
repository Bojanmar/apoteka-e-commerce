import { AdminLoginForm } from "@/components/admin-login-form";

export default function AdminLoginPage() {
  return (
    <main className="min-h-screen bg-[#FBF8F4] px-5 py-12">
      <div className="mx-auto max-w-md border border-[#ECE6DD] bg-[#FDFCF8] p-8 shadow-[0_18px_52px_rgba(76,61,43,0.06)]">
        <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#6F8F72]">Admin panel</p>
        <h1 className="mt-4 text-4xl font-light tracking-[-0.05em] text-[#1F2A44]">Prijava.</h1>
        <p className="mt-3 text-sm leading-6 text-[#6D665B]">
          Privremena zaštita lozinkom za Phase 1 admin. Za produkciju preporuka je Supabase Auth ili Clerk.
        </p>
        <AdminLoginForm />
      </div>
    </main>
  );
}
