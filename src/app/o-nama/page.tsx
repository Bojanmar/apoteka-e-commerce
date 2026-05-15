import { Award, HeartHandshake, ShieldCheck, UsersRound } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { TrustBadge } from "@/components/trust-badge";

export default function AboutPage() {
  return (
    <PageShell>
      <section className="px-4 py-10 md:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 rounded-[2.5rem] border border-emerald-950/10 bg-white p-6 md:p-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700">O apoteci</p>
              <h1 className="mt-4 text-4xl font-semibold tracking-[-0.05em] text-slate-950 md:text-6xl">Lokalno poverenje, moderno online iskustvo.</h1>
              <p className="mt-6 text-lg leading-8 text-slate-600">
                Apotekar Online je zamišljen kao digitalni produžetak apotekarske usluge: pregledan izbor, odgovoran ton, jasne informacije i kupovina koja ne pritiska korisnika.
              </p>
            </div>
            <div className="rounded-[2rem] bg-gradient-to-br from-emerald-50 via-white to-sky-50 p-6">
              <p className="text-sm font-semibold text-emerald-800">Princip dizajna</p>
              <p className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-slate-950">Manje buke. Više jasnoće. Više poverenja.</p>
            </div>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <TrustBadge icon={Award} title="Apotekarski identitet" description="Vizuelni sistem poštuje poverenje koje korisnici očekuju od apoteke." />
            <TrustBadge icon={HeartHandshake} title="Topao pristup" description="Ton je stručan, ali pristupačan i dovoljno ljudski." />
            <TrustBadge icon={ShieldCheck} title="Odgovorna komunikacija" description="Bez prejakih medicinskih obećanja i agresivne prodaje." />
            <TrustBadge icon={UsersRound} title="Porodična rutina" description="Kategorije su organizovane oko stvarnih potreba domaćinstva." />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
