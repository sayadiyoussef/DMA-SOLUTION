import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CTA } from "@/components/CTA";

const posts: Record<string, { title: string; description: string; paragraphs: string[]; keywords: string[] }> = {
  "erp-medical-definition": {
    title: "ERP médical : définition, modules et critères de choix",
    description: "Définition d’un ERP médical, modules essentiels et critères pour sélectionner une solution modulaire.",
    keywords: ["ERP médical", "ERP santé", "logiciel clinique", "modules", "SIH"],
    paragraphs: [
      "Un ERP médical (ou ERP santé) est une plateforme logicielle qui unifie les processus clés d’un établissement de santé : parcours patient, activité médicale, facturation, stocks, RH et pilotage.",
      "L’enjeu principal est d’éviter la fragmentation : lorsque la donnée circule entre les modules, on réduit les ressaisies, on diminue les erreurs et on accélère la prise de décision.",
      "Le critère différenciant n°1 est la modularité : démarrer avec un socle et ajouter des briques à mesure que l’établissement grandit (ou que les besoins se précisent).",
      "Enfin, la direction doit pouvoir accéder à des KPIs en temps réel : flux patients, occupation, revenus, impayés, consommation, performance opérationnelle."
    ],
  },
  "parcours-patient-digital": {
    title: "Digitaliser le parcours patient : de l’admission à la sortie",
    description: "Les étapes du parcours patient et les gains quand tout est centralisé et traçable.",
    keywords: ["parcours patient", "admission", "hospitalisation", "sortie", "dossier patient"],
    paragraphs: [
      "Digitaliser le parcours patient consiste à connecter les étapes administratives, médicales et financières dans une logique continue : admission, prise en charge, examens, séjour, sortie et suivi.",
      "La valeur d’un ERP médical 360° est de fournir un dossier patient unique et traçable, tout en alimentant automatiquement la facturation et les indicateurs direction.",
      "Les gains sont concrets : baisse des ressaisies, meilleure coordination des services, réduction des délais, et amélioration de l’expérience patient."
    ],
  },
  "pilotage-clinique-temps-reel": {
    title: "Pilotage clinique en temps réel : quels KPIs suivre ?",
    description: "KPIs médicaux, financiers et opérationnels pour décider vite et bien.",
    keywords: ["pilotage", "tableau de bord", "KPI clinique", "BI santé", "temps réel"],
    paragraphs: [
      "Le pilotage en temps réel est indispensable lorsque l’activité est complexe : flux patients, occupation, ressources, facturation, stocks et qualité.",
      "Les KPIs médicaux incluent notamment : admissions, durée moyenne de séjour, activité par service, actes, no-shows et réadmissions.",
      "Les KPIs financiers portent sur : chiffre d’affaires, reste à charge, impayés, délais de règlement, marges par activité.",
      "Les KPIs opérationnels : occupation, charge RH, consommation de stocks, délai de rendu, et disponibilité des ressources critiques."
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(posts).map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = posts[params.slug];
  if (!p) return {};
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: `/fr/ressources/${params.slug}` },
  };
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const p = posts[params.slug];
  if (!p) return notFound();

  return (
    <>
      <section className="section">
        <div className="container-page">
          <div className="mx-auto max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <Link className="badge hover:border-slate-300" href="/fr/ressources">Ressources</Link>
              <span className="text-xs text-slate-400">/</span>
              <span className="badge">Guide</span>
            </div>

            <h1 className="mt-6 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
              {p.title}
            </h1>
            <p className="mt-4 text-pretty text-base text-slate-600 sm:text-lg">{p.description}</p>

            <article className="mt-10 space-y-4 text-slate-700">
              {p.paragraphs.map((t) => (
                <p key={t} className="text-sm sm:text-base">{t}</p>
              ))}
            </article>

            <div className="mt-10 flex flex-wrap gap-2">
              {p.keywords.map((k) => (
                <span key={k} className="badge">{k}</span>
              ))}
            </div>

            <div className="mt-12 flex flex-col gap-3 sm:flex-row">
              <Link className="btn-primary" href="/fr/contact">Demander une démo</Link>
              <Link className="btn-secondary" href="/fr/dma-solutions">Découvrir DMA Solutions</Link>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
