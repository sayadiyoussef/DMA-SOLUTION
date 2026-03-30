import type { Metadata } from "next";
import Link from "next/link";
import { secteurs } from "@/content/secteurs";
import { SectionHeading } from "@/components/SectionHeading";
import { CTA } from "@/components/CTA";

export const metadata: Metadata = {
  title: "Secteurs",
  description:
    "DMA Solutions s’adapte aux cliniques, hôpitaux, cabinets médicaux, laboratoires et pharmacies grâce à une approche ERP modulaire.",
  alternates: { canonical: "/fr/secteurs" },
};

export default function SecteursPage() {
  return (
    <>
      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="Adapté à la santé"
            title="Une solution par type d’établissement"
            subtitle="Même socle, différents usages : activez les briques pertinentes selon votre organisation."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {secteurs.map((s) => (
              <Link key={s.slug} href={`/fr/secteurs/${s.slug}`} className="card p-6 hover:shadow-soft transition">
                <div className="flex items-start gap-4">
                  <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-soft">
                    <s.icon className="h-5 w-5 text-slate-900" />
                  </div>
                  <div>
                    <div className="text-base font-semibold">{s.title}</div>
                    <p className="mt-1 text-sm text-slate-600">{s.short}</p>
                    <div className="mt-4 inline-flex items-center gap-2 text-xs text-slate-500">
                      <span className="kbd">/secteurs</span>
                      <span>→</span>
                      <span className="kbd">{s.slug}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
