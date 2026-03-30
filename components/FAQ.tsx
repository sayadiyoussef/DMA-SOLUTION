import { faq } from "@/content/faq";

export function FAQ() {
  return (
    <section className="section">
      <div className="container-page">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">FAQ</h2>
          <div className="mt-6 space-y-4">
            {faq.map((item) => (
              <details key={item.q} className="card p-6">
                <summary className="cursor-pointer select-none text-sm font-semibold">
                  {item.q}
                </summary>
                <p className="mt-3 text-sm text-slate-600">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
