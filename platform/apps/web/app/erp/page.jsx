import ProtectedShell from "../components/ProtectedShell";

export const metadata = {
  title: "Operations Hub",
  description: "Team area for feed mill planning, stock, and quality checks.",
  alternates: {
    canonical: "/erp"
  },
  robots: {
    index: false,
    follow: false
  }
};

const modules = [
  "Feed formulation",
  "Raw materials inventory",
  "Batch tracking",
  "QC approvals",
  "Operator activity"
];

export default function ErpPage() {
  return (
    <ProtectedShell
      title="Sign in to continue"
      allowedRoles={["staff", "admin"]}
    >
      <section className="brand-page-shell brand-page-flow">
        <h2 className="text-3xl font-bold text-gue-deep">Feed Mill Operations Hub</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {modules.map((item) => (
            <article key={item} className="card">
              <h3 className="font-semibold">{item}</h3>
              <p className="mt-2 text-sm text-slate-600">Used by the team to keep daily operations organized.</p>
            </article>
          ))}
        </div>
      </section>
    </ProtectedShell>
  );
}
