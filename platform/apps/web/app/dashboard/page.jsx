import ProtectedShell from "../components/ProtectedShell";

export const metadata = {
  title: "Dashboard",
  description: "Account summary for orders, payments, stock, and deliveries.",
  alternates: {
    canonical: "/dashboard"
  },
  robots: {
    index: false,
    follow: false
  }
};

export default function DashboardPage() {
  return (
    <ProtectedShell
      title="Sign in to continue"
      allowedRoles={["customer", "farmer", "staff", "admin"]}
    >
      <section className="brand-page-shell brand-page-flow">
        <h2 className="text-3xl font-bold text-gue-deep">Account Summary</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <article className="card">
            <h3 className="text-sm uppercase tracking-wide text-slate-500">Orders</h3>
            <p className="mt-2 text-xl font-bold">Recent purchases and requests</p>
          </article>
          <article className="card">
            <h3 className="text-sm uppercase tracking-wide text-slate-500">Payments</h3>
            <p className="mt-2 text-xl font-bold">Completed and pending payments</p>
          </article>
          <article className="card">
            <h3 className="text-sm uppercase tracking-wide text-slate-500">Stock</h3>
            <p className="mt-2 text-xl font-bold">Product availability and stock updates</p>
          </article>
          <article className="card">
            <h3 className="text-sm uppercase tracking-wide text-slate-500">Deliveries</h3>
            <p className="mt-2 text-xl font-bold">Orders on the way</p>
          </article>
        </div>
      </section>
    </ProtectedShell>
  );
}
