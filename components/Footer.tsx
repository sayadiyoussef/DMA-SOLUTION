import Link from "next/link";
import { site } from "@/content/site";
import { Logo } from "@/components/Logo";

export function Footer() {
  return (
    <footer className="border-t border-slate-200/60 bg-white">
      <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-3">
          <Logo />
          <p className="text-sm text-slate-600">
            ERP médical 360° modulaire pour unifier le parcours patient, l’activité médicale,
            la facturation, les stocks, les RH et le pilotage décisionnel.
          </p>
          <p className="text-xs text-slate-500">© {new Date().getFullYear()} DMA Solutions</p>
        </div>

        <div className="space-y-3">
          <div className="text-sm font-semibold">Solutions</div>
          <ul className="space-y-2 text-sm text-slate-600">
            <li><Link className="hover:text-slate-900" href={site.routes.solution}>DMA Solutions</Link></li>
            <li><Link className="hover:text-slate-900" href={site.routes.modules}>Modules</Link></li>
            <li><Link className="hover:text-slate-900" href={site.routes.secteurs}>Secteurs</Link></li>
          </ul>
        </div>

        <div className="space-y-3">
          <div className="text-sm font-semibold">Ressources</div>
          <ul className="space-y-2 text-sm text-slate-600">
            <li><Link className="hover:text-slate-900" href={site.routes.ressources}>Guides & articles</Link></li>
            <li><Link className="hover:text-slate-900" href={site.routes.contact}>Demander une démo</Link></li>
          </ul>
        </div>

        <div className="space-y-3">
          <div className="text-sm font-semibold">Contact</div>
          <p className="text-sm text-slate-600">
            Pour une démonstration, une demande d’intégration ou un accompagnement projet, contactez-nous.
          </p>
          <Link className="btn-primary w-fit" href={site.routes.contact}>Demander une démo</Link>
        </div>
      </div>
    </footer>
  );
}
