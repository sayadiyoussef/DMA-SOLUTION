import type { Metadata } from "next";
import Link from "next/link";
import { modules } from "@/content/modules";
import { SectionHeading } from "@/components/SectionHeading";
import { CTA } from "@/components/CTA";

export const metadata: Metadata = {
  title: "Modules",
  description:
    "Explorez les modules DMA Solutions : parcours patient, activité médicale, facturation, stocks, RH, pilotage décisionnel, sécurité et application patient.",
  alternates: { canonical: "/fr/modules" },
};

export default function ModulesPage() {
  return (
    <>
      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="Briques fonctionnelles"
            title="Choisissez vos modules, déployez à votre rythme"
            subtitle="DMA Solutions est un ERP médical modulaire : chaque brique est indépendante, mais parfaitement interconnectée."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {modules.map((m) => (
              <Link key={m.slug} href={`/fr/modules/${m.slug}`} className="card p-6 hover:shadow-soft transition">
                <div className="flex items-start gap-4">
                  <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-soft">
                    <m.icon className="h-5 w-5 text-slate-900" />
                  </div>
                  <div>
                    <div className="text-base font-semibold">{m.title}</div>
                    <p className="mt-1 text-sm text-slate-600">{m.short}</p>
                    <div className="mt-4 inline-flex items-center gap-2 text-xs text-slate-500">
                      <span className="kbd">/modules</span>
                      <span>→</span>
                      <span className="kbd">{m.slug}</span>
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
