import { websiteSections } from "../site-data";

export const metadata = {
  title: "Fertilizer",
  description:
    "Organic fertilizer production from manure recycling, compost products, and bio-fertilizer systems.",
  alternates: {
    canonical: "/fertilizer"
  }
};

export default function FertilizerPage() {
  const fertilizer = websiteSections.find((section) => section.id === "fertilizer");

  if (!fertilizer) {
    return null;
  }

  return (
    <section className="brand-page-shell">
      <p className="brand-kicker">FERTILIZER</p>
      <h1 className="brand-page-title">{fertilizer.title}</h1>
      <div className="brand-service-grid">
        {fertilizer.cards.map((card, index) => (
          <article key={card.title} className={`brand-service-card brand-service-tone-${index % 3}`}>
            <h3>{card.title}</h3>
            <p>{card.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
