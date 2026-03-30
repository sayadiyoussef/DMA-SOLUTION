import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { secteursBySlug, secteurs } from "@/content/secteurs";
import { modules } from "@/content/modules";
import { CTA } from "@/components/CTA";

export function generateStaticParams() {
  return secteurs.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const s = secteursBySlug[params.slug];
  if (!s) return {};
  return {
    title: s.title,
    description: s.short,
    alternates: { canonical: `/fr/secteurs/${s.slug}` },
  };
}

export default function SecteurPage({ params }: { params: { slug: string } }) {
  const s = secteursBySlug[params.slug];
  if (!s) return notFound();

  const recommended = (() => {
    // simple mapping by sector
    if (s.slug === "pharmacies") return ["stocks-pharmacie", "facturation-assurance", "pilotage-decisionnel"];
    if (s.slug === "laboratoires") return ["parcours-patient", "pilotage-decisionnel", "securite-conformite"];
    if (s.slug === "cabinets") return ["rendez-vous-planning", "activite-medicale", "facturation-assurance"];
    if (s.slug === "hopitaux") return ["parcours-patient", "activite-medicale", "pilotage-decisionnel"];
    return ["parcours-patient", "facturation-assurance", "stocks-pharmacie"];
  })();

  const moduleCards = modules.filter((m) => recommended.includes(m.slug));

  return (
    <>
      <section className="section">
        <div className="container-page">
          <div className="mx-auto max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <Link className="badge hover:border-slate-300" href="/fr/secteurs">Secteurs</Link>
              <span className="text-xs text-slate-400">/</span>
              <span className="badge">{s.title}</span>
            </div>

            <h1 className="mt-6 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
              {s.title}
            </h1>
            <p className="mt-4 text-pretty text-base text-slate-600 sm:text-lg">{s.short}</p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <div className="card p-8">
                <h2 className="text-xl font-semibold tracking-tight">Cas d’usage fréquents</h2>
                <ul className="mt-4 space-y-2 text-sm text-slate-700">
                  {s.useCases.map((u) => (
                    <li key={u} className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">{u}</li>
                  ))}
                </ul>
              </div>

              <div className="card p-8">
                <h2 className="text-xl font-semibold tracking-tight">Bénéfices</h2>
                <ul className="mt-4 space-y-2 text-sm text-slate-700">
                  {s.benefits.map((b) => (
                    <li key={b} className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">{b}</li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Link className="btn-primary" href="/fr/contact">Demander une démo</Link>
                  <Link className="btn-secondary" href="/fr/modules">Voir les modules</Link>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <h2 className="text-2xl font-semibold tracking-tight">Modules recommandés</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {moduleCards.map((m) => (
                  <Link key={m.slug} href={`/fr/modules/${m.slug}`} className="card p-6 hover:shadow-soft transition">
                    <div className="flex items-start gap-4">
                      <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-soft">
                        <m.icon className="h-5 w-5 text-slate-900" />
                      </div>
                      <div>
                        <div className="text-base font-semibold">{m.title}</div>
                        <p className="mt-1 text-sm text-slate-600">{m.short}</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
