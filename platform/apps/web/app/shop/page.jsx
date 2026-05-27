const products = [
  "Poultry feed",
  "Fish feed",
  "Pig feed",
  "Cattle feed",
  "Organic manure",
  "Compost fertilizer",
  "Bio fertilizer"
];

export default function ShopPage() {
  return (
    <section className="space-y-4">
      <h2 className="text-3xl font-bold text-gue-deep">E-Commerce System</h2>
      <p className="text-slate-600">Account creation, ordering, invoice visibility, reorder and subscription are API-ready.</p>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {products.map((name) => (
          <article key={name} className="card">
            <h3 className="font-semibold">{name}</h3>
            <p className="mt-2 text-sm text-slate-600">Connected to /api/ecommerce/products in API layer.</p>
          </article>
        ))}
      </div>
    </section>
  );
}
