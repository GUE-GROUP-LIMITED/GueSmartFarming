export default function DashboardPage() {
  return (
    <section className="space-y-4">
      <h2 className="text-3xl font-bold text-gue-deep">Admin Dashboard</h2>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <article className="card">
          <h3 className="text-sm uppercase tracking-wide text-slate-500">Financials</h3>
          <p className="mt-2 text-xl font-bold">Revenue, expenses, margin</p>
        </article>
        <article className="card">
          <h3 className="text-sm uppercase tracking-wide text-slate-500">Operations</h3>
          <p className="mt-2 text-xl font-bold">Feed produced and sold</p>
        </article>
        <article className="card">
          <h3 className="text-sm uppercase tracking-wide text-slate-500">Inventory</h3>
          <p className="mt-2 text-xl font-bold">Low stock and warehouse status</p>
        </article>
        <article className="card">
          <h3 className="text-sm uppercase tracking-wide text-slate-500">Logistics</h3>
          <p className="mt-2 text-xl font-bold">Deliveries in transit</p>
        </article>
      </div>
    </section>
  );
}
