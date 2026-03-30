import Link from "next/link";
import Image from "next/image";
import { site } from "@/content/site";
import { SectionHeading } from "@/components/SectionHeading";
import { FeatureCard } from "@/components/FeatureCard";
import { CTA } from "@/components/CTA";
import { Stats } from "@/components/Stats";
import { SEOJsonLd } from "@/components/SEOJsonLd";
import { Building2, Boxes, LineChart, ShieldCheck, Smartphone, Stethoscope } from "lucide-react";

export default function HomeFR() {
  const features = [
    {
      title: "ERP médical 360°",
      description:
        "Une seule plateforme pour le parcours patient, l’activité médicale, la facturation, les stocks, les RH et le pilotage.",
      icon: Stethoscope,
    },
    {
      title: "Modularité LEGO",
      description:
        "Activez uniquement les briques utiles. Chaque brique s’imbrique et alimente automatiquement les autres.",
      icon: Building2,
    },
    {
      title: "Pilotage en temps réel",
      description:
        "Tableaux de bord direction : KPIs médicaux, financiers et opérationnels, sans ressaisie ni extraction manuelle.",
      icon: LineChart,
    },
    {
      title: "Stocks & pharmacie",
      description:
        "Traçabilité par lot, péremption, alertes de rupture et lien direct avec prescriptions et actes.",
      icon: Boxes,
    },
    {
      title: "Sécurité & traçabilité",
      description:
        "Rôles, journal d’audit, gouvernance des accès : une base solide pour les données de santé.",
      icon: ShieldCheck,
    },
    {
      title: "Application patient",
      description:
        "Rendez-vous, résultats, documents, échanges : une expérience patient moderne et autonome.",
      icon: Smartphone,
    },
  ];

  return (
    <>
      <SEOJsonLd />
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid gradient-hero" />
        <div className="relative">
          <div className="container-page pt-16 sm:pt-20">
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-4 py-2 text-xs text-slate-700 backdrop-blur">
                <span className="font-medium">DMA Solutions</span>
                <span className="h-1 w-1 rounded-full bg-slate-400" />
                <span>ERP médical modulaire 360°</span>
              </div>
              <h1 className="mt-6 text-balance text-4xl font-semibold tracking-tight sm:text-6xl">
                Unifiez le <span className="text-gradient">parcours patient</span>, la gestion et le pilotage
              </h1>
              <p className="mt-6 text-pretty text-base text-slate-700 sm:text-lg">
                De l’enregistrement à la sortie, DMA Solutions connecte le médical, la facturation, les stocks,
                les RH et le décisionnel dans une seule source de vérité.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link className="btn-primary" href={site.routes.contact}>Demander une démo</Link>
                <Link className="btn-secondary" href={site.routes.solution}>Découvrir l’ERP</Link>
              </div>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-600">
                <span className="badge">Cabinets</span>
                <span className="badge">Cliniques</span>
                <span className="badge">Hôpitaux</span>
                <span className="badge">Laboratoires</span>
                <span className="badge">Pharmacies</span>
              </div>
            </div>

            <div className="mt-14">
              <div className="card overflow-hidden">
                <div className="grid gap-0 lg:grid-cols-2">
                  <div className="p-8 sm:p-10">
                    <div className="badge">Pourquoi ça marche</div>
                    <h2 className="mt-4 text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
                      Fin de la fragmentation : tout est connecté, en temps réel
                    </h2>
                    <p className="mt-4 text-slate-600">
                      Dans beaucoup de structures, le médical, la facturation et l’admin vivent dans des outils séparés.
                      DMA Solutions les rassemble : lorsqu’un acte est saisi, il alimente automatiquement la facturation
                      et les tableaux de bord.
                    </p>
                    <ul className="mt-6 space-y-3 text-sm text-slate-700">
                      <li>• Dossier patient unique et traçable</li>
                      <li>• Facturation connectée aux actes</li>
                      <li>• Indicateurs direction en temps réel</li>
                      <li>• Modules activables au besoin</li>
                    </ul>
                    <div className="mt-8 flex flex-wrap gap-3">
                      <Link className="btn-primary" href={site.routes.modules}>Voir les modules</Link>
                      <Link className="btn-secondary" href={site.routes.secteurs}>Voir par secteur</Link>
                    </div>
                    <p className="mt-6 text-xs text-slate-500">
                      Astuce : commencez avec un socle, puis ajoutez des briques (pharmacie, RH, décisionnel…).
                    </p>
                  </div>

                  <div className="relative bg-slate-950">
                    <div className="absolute inset-0 opacity-30 bg-grid" />
                    <div className="relative p-6 sm:p-8">
                      <div className="rounded-2xl bg-white/5 p-4">
                        <p className="text-xs text-slate-300">Aperçu interface (exemple)</p>
                        <div className="mt-3 overflow-hidden rounded-xl border border-white/10">
                          <Image
                            src="/dashboard.png"
                            alt="Aperçu dashboard DMA Solutions"
                            width={1200}
                            height={700}
                            className="h-auto w-full"
                            priority
                          />
                        </div>
                      </div>
                      <div className="mt-6 grid gap-3 sm:grid-cols-2">
                        <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-white">
                          <div className="text-xs text-slate-300">Architecture</div>
                          <div className="mt-1 text-sm font-semibold">Briques interconnectées</div>
                        </div>
                        <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-white">
                          <div className="text-xs text-slate-300">Data</div>
                          <div className="mt-1 text-sm font-semibold">Source unique, temps réel</div>
                        </div>
                      </div>
                      <div className="mt-6 text-xs text-slate-300">
                        Conseil : remplacez cette image par vos captures réelles quand vous les avez.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <Stats />

      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="Fonctionnalités clés"
            title="Tout ce qu’un établissement de santé attend d’un ERP moderne"
            subtitle="Conçu pour le terrain. Pensé pour la direction. Scalable par modules."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <FeatureCard key={f.title} title={f.title} description={f.description} icon={f.icon} />
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
