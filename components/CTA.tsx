import Link from "next/link";
import { site } from "@/content/site";

export function CTA() {
  return (
    <section className="section">
      <div className="container-page">
        <div className="card overflow-hidden">
          <div className="bg-grid gradient-hero p-10 sm:p-12">
            <div className="mx-auto max-w-3xl text-center">
              <div className="badge">Démonstration</div>
              <h3 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
                Découvrez un ERP médical modulaire qui connecte soin, gestion et pilotage
              </h3>
              <p className="mt-4 text-pretty text-slate-700">
                Présentez-nous votre structure (cabinet, clinique, hôpital, laboratoire, pharmacie) et
                obtenez une démo orientée sur vos processus et vos indicateurs clés.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link className="btn-primary" href={site.routes.contact}>Demander une démo</Link>
                <Link className="btn-secondary" href={site.routes.modules}>Explorer les modules</Link>
              </div>
              <p className="mt-6 text-xs text-slate-600">
                Astuce : commencez avec un socle (parcours patient + médical + facturation) puis ajoutez les briques.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
