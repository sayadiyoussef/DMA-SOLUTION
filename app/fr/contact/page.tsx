import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { Mail, Phone, ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact & Démo",
  description:
    "Demandez une démonstration de DMA Solutions. Parlez-nous de votre établissement et de vos besoins (modules, parcours patient, facturation, stocks, décisionnel).",
  alternates: { canonical: "/fr/contact" },
};

export default function ContactPage() {
  return (
    <section className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow="Contact"
          title="Demandez une démonstration personnalisée"
          subtitle="Décrivez votre structure (cabinet, clinique, hôpital, laboratoire, pharmacie). Nous vous proposons une démo orientée sur vos processus et indicateurs."
        />

        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          <div className="card p-8 sm:p-10">
            <h2 className="text-xl font-semibold tracking-tight">Ce que vous obtenez</h2>
            <ul className="mt-5 space-y-3 text-sm text-slate-700">
              {[
                "Cartographie rapide de votre parcours patient",
                "Sélection des modules pertinents (briques)",
                "Démonstration orientée soins + gestion + pilotage",
                "Estimation du périmètre et des étapes de déploiement",
              ].map((t) => (
                <li key={t} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-slate-900" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <div className="card-muted p-5">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <Mail className="h-4 w-4" />
                  Email
                </div>
                <p className="mt-2 text-sm text-slate-600">contact@direct-medical.net</p>
              </div>
              <div className="card-muted p-5">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <Phone className="h-4 w-4" />
                  Téléphone
                </div>
                <p className="mt-2 text-sm text-slate-600">(+216) XX XXX XXX</p>
              </div>
            </div>

            <p className="mt-6 text-xs text-slate-500">
              Vous pouvez remplacer ces coordonnées par les informations officielles.
            </p>
          </div>

          <div className="card p-8 sm:p-10">
            <h2 className="text-xl font-semibold tracking-tight">Formulaire (front-end)</h2>
            <p className="mt-3 text-sm text-slate-600">
              Ce formulaire est prêt côté UI. Pour l’envoi, connectez une API (Next Route Handler) ou un service (HubSpot, Formspree, etc.).
            </p>

            <form className="mt-6 space-y-4">
              <div>
                <label className="text-sm font-medium">Nom & prénom</label>
                <input className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400"
                  placeholder="Votre nom" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-medium">Email</label>
                  <input className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400"
                    placeholder="vous@entreprise.com" />
                </div>
                <div>
                  <label className="text-sm font-medium">Téléphone</label>
                  <input className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400"
                    placeholder="+216 ..." />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium">Type d’établissement</label>
                <select className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400">
                  <option>Cabinet / Centre médical</option>
                  <option>Clinique</option>
                  <option>Hôpital</option>
                  <option>Laboratoire</option>
                  <option>Pharmacie</option>
                  <option>Autre</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium">Message</label>
                <textarea className="mt-2 min-h-[120px] w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400"
                  placeholder="Décrivez votre besoin (modules, périmètre, contraintes)..." />
              </div>

              <button type="button" className="btn-primary w-full">
                Envoyer la demande <ArrowRight className="h-4 w-4" />
              </button>

              <p className="text-xs text-slate-500">
                En production, branchez l’action du bouton sur votre endpoint d’envoi.
              </p>
            </form>

            <div className="mt-6 text-sm">
              <Link className="text-slate-700 underline underline-offset-4 hover:text-slate-900" href="/fr/dma-solutions">
                Voir la page DMA Solutions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
