export default function PortalPage() {
  return (
    <section className="space-y-4">
      <h2 className="text-3xl font-bold text-gue-deep">Farmer Portal</h2>
      <div className="grid gap-4 md:grid-cols-2">
        <article className="card">
          <h3 className="font-semibold">Account and Profile</h3>
          <p className="mt-2 text-sm text-slate-600">Role-based farmer account with profile and permissions.</p>
        </article>
        <article className="card">
          <h3 className="font-semibold">Invoices and Delivery Tracking</h3>
          <p className="mt-2 text-sm text-slate-600">Connected to portal, ecommerce and logistics API modules.</p>
        </article>
      </div>
    </section>
  );
}
