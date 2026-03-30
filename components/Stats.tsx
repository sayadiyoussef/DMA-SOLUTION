export function Stats() {
  const stats = [
    { k: "Parcours patient", v: "Entrée → sortie", d: "Flux unifiés, traçables, en temps réel." },
    { k: "Modularité", v: "Briques", d: "Activez uniquement ce dont vous avez besoin." },
    { k: "Pilotage", v: "Temps réel", d: "KPIs médicaux, financiers et opérationnels." },
    { k: "Expérience patient", v: "App", d: "Rendez-vous, résultats, documents, échanges." },
  ];

  return (
    <section className="section">
      <div className="container-page">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.k} className="card-muted p-6">
              <div className="text-xs font-medium text-slate-600">{s.k}</div>
              <div className="mt-2 text-2xl font-semibold tracking-tight">{s.v}</div>
              <p className="mt-2 text-sm text-slate-600">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
