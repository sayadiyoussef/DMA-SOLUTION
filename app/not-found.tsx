import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page section">
      <div className="card p-10 text-center">
        <div className="text-sm text-slate-600">404</div>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Page introuvable</h1>
        <p className="mt-4 text-slate-600">
          La page que vous cherchez n’existe pas (ou a été déplacée).
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link className="btn-primary" href="/fr">Retour à l’accueil</Link>
          <Link className="btn-secondary" href="/fr/contact">Demander une démo</Link>
        </div>
      </div>
    </div>
  );
}
