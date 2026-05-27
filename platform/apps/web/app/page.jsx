const layers = [
  "Public Website",
  "E-Commerce System",
  "Farmer Portal",
  "ERP Dashboard",
  "Inventory System",
  "Production System",
  "Livestock Monitoring",
  "Delivery System",
  "Accounting Module",
  "Mobile App API"
];

export default function HomePage() {
  return (
    <section className="space-y-6">
      <div className="rounded-2xl bg-gradient-to-br from-gue-deep to-gue-green p-8 text-white">
        <p className="mb-2 text-xs uppercase tracking-[0.22em] text-emerald-100">Production foundation</p>
        <h2 className="text-4xl font-bold">Full Production System for Gue Smart Farming Limited</h2>
        <p className="mt-3 max-w-3xl text-emerald-50">
          This workspace now includes modular API services, frontend app shells, PostgreSQL schema design,
          and operating workflows for feed, livestock, fertilizer, delivery, and finance.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {layers.map((layer) => (
          <article key={layer} className="card">
            <h3 className="text-lg font-semibold text-gue-deep">{layer}</h3>
            <p className="mt-2 text-sm text-slate-600">Enabled in phase-1 scaffold with API contracts and UI entry points.</p>
          </article>
        ))}
      </div>
    </section>
  );
}
