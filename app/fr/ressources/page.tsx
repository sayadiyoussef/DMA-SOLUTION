import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { CTA } from "@/components/CTA";

export const metadata: Metadata = {
  title: "Ressources",
  description:
    "Guides et ressources sur l’ERP médical, le parcours patient, le SIH et le pilotage en temps réel.",
  alternates: { canonical: "/fr/ressources" },
};

const posts = [
  {
    slug: "erp-medical-definition",
    title: "ERP médical : définition, modules et critères de choix",
    excerpt:
      "Comprendre ce qu’est un ERP médical et comment choisir une solution modulaire adaptée à votre établissement.",
    readingTime: "6 min",
  },
  {
    slug: "parcours-patient-digital",
    title: "Digitaliser le parcours patient : de l’admission à la sortie",
    excerpt:
      "Les étapes clés, les pièges à éviter et les gains opérationnels lorsque tout est connecté.",
    readingTime: "7 min",
  },
  {
    slug: "pilotage-clinique-temps-reel",
    title: "Pilotage clinique en temps réel : quels KPIs suivre ?",
    excerpt:
      "KPIs médicaux, financiers et opérationnels pour une direction qui décide vite et bien.",
    readingTime: "5 min",
  },
];

export default function RessourcesPage() {
  return (
    <>
      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="SEO & expertise"
            title="Guides, bonnes pratiques et insights SI santé"
            subtitle="Du contenu pour aider les décideurs à structurer leur SI, unifier la donnée et améliorer la performance."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => (
              <Link key={p.slug} href={`/fr/ressources/${p.slug}`} className="card p-6 hover:shadow-soft transition">
                <div className="badge">{p.readingTime}</div>
                <h3 className="mt-4 text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{p.excerpt}</p>
                <div className="mt-4 text-xs text-slate-500">Lire →</div>
              </Link>
            ))}
          </div>

          <div className="mt-12 card p-8 sm:p-10">
            <h2 className="text-2xl font-semibold tracking-tight">Besoin d’un contenu sur mesure ?</h2>
            <p className="mt-3 text-slate-600">
              Cette section peut évoluer en blog complet (MDX, CMS, catégories, auteurs, etc.). On peut aussi publier
              des pages piliers SEO : ERP médical, SIH, parcours patient, facturation clinique, etc.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link className="btn-primary" href="/fr/contact">Parler à un expert</Link>
              <Link className="btn-secondary" href="/fr/dma-solutions">Voir la solution</Link>
            </div>
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
