import ProtectedShell from "../components/ProtectedShell";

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
      title="Access Required"
      allowedRoles={["staff", "admin"]}
    >
      <section className="space-y-4">
        <h2 className="text-3xl font-bold text-gue-deep">Feed Mill ERP System</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {modules.map((item) => (
            <article key={item} className="card">
              <h3 className="font-semibold">{item}</h3>
              <p className="mt-2 text-sm text-slate-600">Managed by ERP, production and inventory services.</p>
            </article>
          ))}
        </div>
      </section>
    </ProtectedShell>
  );
}
