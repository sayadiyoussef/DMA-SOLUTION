import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { modulesBySlug, modules } from "@/content/modules";
import { CTA } from "@/components/CTA";

export function generateStaticParams() {
  return modules.map((m) => ({ slug: m.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const m = modulesBySlug[params.slug];
  if (!m) return {};
  return {
    title: m.title,
    description: m.short,
    alternates: { canonical: `/fr/modules/${m.slug}` },
  };
}

export default function ModulePage({ params }: { params: { slug: string } }) {
  const m = modulesBySlug[params.slug];
  if (!m) return notFound();

  return (
    <>
      <section className="section">
        <div className="container-page">
          <div className="mx-auto max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <Link className="badge hover:border-slate-300" href="/fr/modules">Modules</Link>
              <span className="text-xs text-slate-400">/</span>
              <span className="badge">{m.title}</span>
            </div>

            <h1 className="mt-6 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
              {m.title}
            </h1>
            <p className="mt-4 text-pretty text-base text-slate-600 sm:text-lg">{m.short}</p>

            <div className="mt-10 space-y-6">
              {m.sections.map((s) => (
                <div key={s.title} className="card p-8">
                  <h2 className="text-xl font-semibold tracking-tight">{s.title}</h2>
                  <div className="mt-4 space-y-3 text-slate-600">
                    {s.body.map((p) => (
                      <p key={p} className="text-sm sm:text-base">{p}</p>
                    ))}
                  </div>
                  {s.bullets && (
                    <ul className="mt-5 grid gap-2 text-sm text-slate-700 sm:grid-cols-2">
                      {s.bullets.map((b) => (
                        <li key={b} className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-2">
              {m.keywords.slice(0, 6).map((k) => (
                <span key={k} className="badge">{k}</span>
              ))}
            </div>

            <div className="mt-12 flex flex-col gap-3 sm:flex-row">
              <Link className="btn-primary" href="/fr/contact">Demander une démo</Link>
              <Link className="btn-secondary" href="/fr/dma-solutions">Voir la solution</Link>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
