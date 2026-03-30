import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import { SectionHeading } from "@/components/SectionHeading";
import { FeatureCard } from "@/components/FeatureCard";
import { CTA } from "@/components/CTA";
import { FAQ } from "@/components/FAQ";
import { Boxes, LineChart, Receipt, ShieldCheck, Smartphone, Stethoscope, Users, ClipboardList, Layers3 } from "lucide-react";

export const metadata: Metadata = {
  title: "ERP médical modulaire 360°",
  description:
    "DMA Solutions est un ERP médical modulaire 360° qui unifie le parcours patient, l’activité médicale, la facturation, les stocks, les RH et le pilotage décisionnel, avec une application patient intégrée.",
  alternates: { canonical: "/fr/dma-solutions" },
};

export default function DMASolutionsPage() {
  const blocks = [
    { title: "Parcours patient", description: "Admission → soins → sortie, dossier patient unique et traçable.", icon: ClipboardList },
    { title: "Activité médicale", description: "Consultations, soins, chirurgie, hospitalisation : couverture complète.", icon: Stethoscope },
    { title: "Facturation & assurances", description: "Automatisation connectée aux actes, suivi et contrôle du cycle de revenus.", icon: Receipt },
    { title: "Stocks & pharmacie", description: "Lots, péremption, alertes, mouvements et lien direct avec l’activité médicale.", icon: Boxes },
    { title: "Ressources humaines", description: "Plannings, affectations, organisation : visibilité sur vos ressources.", icon: Users },
    { title: "Pilotage & décisionnel", description: "KPIs en temps réel : médical, financier, opérationnel.", icon: LineChart },
    { title: "Sécurité & traçabilité", description: "Rôles, audit, contrôle d’accès : gouvernance des données de santé.", icon: ShieldCheck },
    { title: "Application patient", description: "Rendez-vous, résultats, documents, échanges : expérience modernisée.", icon: Smartphone },
  ];

  return (
    <>
      <section className="section">
        <div className="container-page">
          <div className="mx-auto max-w-3xl text-center">
            <div className="badge">ERP santé</div>
            <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
              DMA Solutions : <span className="text-gradient">ERP médical modulaire 360°</span>
            </h1>
            <p className="mt-6 text-pretty text-base text-slate-600 sm:text-lg">
              Dans beaucoup de cliniques, l’information reste fragmentée : le médical dans un système,
              la facturation dans un autre, les RH ailleurs. DMA Solutions unifie tout dans une plateforme
              connectée, fiable et en temps réel.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href={site.routes.contact} className="btn-primary">Demander une démo</Link>
              <Link href={site.routes.modules} className="btn-secondary">Voir tous les modules</Link>
            </div>
          </div>

          <div className="mt-12 card overflow-hidden">
            <div className="bg-grid gradient-hero p-8 sm:p-10">
              <div className="mx-auto max-w-3xl text-center">
                <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-4 py-2 text-xs text-slate-700 backdrop-blur">
                  <Layers3 className="h-4 w-4" />
                  <span className="font-medium">L’approche LEGO</span>
                  <span className="h-1 w-1 rounded-full bg-slate-400" />
                  <span>Des briques qui s’imbriquent parfaitement</span>
                </div>
                <p className="mt-4 text-pretty text-slate-700">
                  DMA Solutions n’est pas un logiciel figé. C’est un ERP médical construit à partir de briques.
                  Chaque brique (module) est activable selon vos besoins, et toutes communiquent nativement :
                  une action médicale alimente automatiquement la brique financière et le pilotage.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-2 text-xs">
                  <span className="badge">Soins</span>
                  <span className="badge">Gestion</span>
                  <span className="badge">Pilotage</span>
                  <span className="badge">Qualité</span>
                  <span className="badge">Stocks</span>
                  <span className="badge">RH</span>
                </div>
              </div>
            </div>
          </div>

          <section className="mt-16">
            <SectionHeading
              eyebrow="Modules interconnectés"
              title="Une plateforme complète, sans rupture entre soin, gestion et décision"
              subtitle="Chaque module partage la même donnée. Vous gagnez en fiabilité, en vitesse et en visibilité."
            />
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {blocks.map((b) => (
                <FeatureCard key={b.title} title={b.title} description={b.description} icon={b.icon} />
              ))}
            </div>
          </section>

          <section className="mt-16">
            <div className="card p-8 sm:p-10">
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Parcours patient : de l’enregistrement à la sortie
              </h2>
              <p className="mt-4 text-slate-600">
                DMA Solutions couvre l’intégralité du parcours patient : admission, consultations, examens,
                hospitalisation, facturation, sortie et suivi. Les informations sont centralisées dans un
                dossier patient unique, sécurisé et traçable.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="card-muted p-6">
                  <div className="text-sm font-semibold">Ce que vous gagnez</div>
                  <ul className="mt-3 space-y-2 text-sm text-slate-600">
                    <li>• Moins de ressaisie et moins d’erreurs</li>
                    <li>• Meilleure coordination entre services</li>
                    <li>• Cycle de facturation plus rapide</li>
                    <li>• KPIs direction disponibles instantanément</li>
                  </ul>
                </div>
                <div className="card-muted p-6">
                  <div className="text-sm font-semibold">Pour qui ?</div>
                  <p className="mt-3 text-sm text-slate-600">
                    Cabinets médicaux, cliniques, hôpitaux, laboratoires et pharmacies : le socle s’adapte
                    à votre organisation et évolue par modules.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Link className="btn-secondary" href="/fr/secteurs/cliniques">Cliniques</Link>
                    <Link className="btn-secondary" href="/fr/secteurs/hopitaux">Hôpitaux</Link>
                    <Link className="btn-secondary" href="/fr/secteurs/cabinets">Cabinets</Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </section>

      <FAQ />
      <CTA />
    </>
  );
}
