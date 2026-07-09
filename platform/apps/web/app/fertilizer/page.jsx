import { websiteSections } from "../site-data";

export const metadata = {
  title: "Fertilizer",
  description:
    "Organic fertilizer products made for healthier crops and better harvests.",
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
      <div className="brand-fertilizer-hero">
        <div className="brand-fertilizer-hero__copy">
          <p className="brand-kicker">FERTILIZER</p>
          <h1 className="brand-page-title">{fertilizer.title}</h1>
          <p className="brand-page-copy">
            Our fertilizer plant turns farm by-products into dependable soil nutrition for healthier
            crops, stronger roots, and more sustainable harvests.
          </p>
        </div>

        <div className="brand-fertilizer-hero__plant" aria-hidden="true">
          <div className="brand-factory-sky" />
          <div className="brand-factory-sun" />
          <div className="brand-factory-silo brand-factory-silo--left" />
          <div className="brand-factory-silo brand-factory-silo--right" />
          <div className="brand-factory-stack brand-factory-stack--left" />
          <div className="brand-factory-stack brand-factory-stack--right" />
          <div className="brand-factory-warehouse" />
          <div className="brand-factory-tower">
            <span className="brand-factory-tower__top" />
            <span className="brand-factory-tower__window brand-factory-tower__window--one" />
            <span className="brand-factory-tower__window brand-factory-tower__window--two" />
            <span className="brand-factory-tower__window brand-factory-tower__window--three" />
          </div>
          <div className="brand-factory-pipe brand-factory-pipe--left" />
          <div className="brand-factory-pipe brand-factory-pipe--right" />
          <div className="brand-factory-bay" />
          <div className="brand-factory-conveyor" />
          <div className="brand-factory-belt" />
          <div className="brand-factory-smoke brand-factory-smoke--one" />
          <div className="brand-factory-smoke brand-factory-smoke--two" />
          <div className="brand-factory-smoke brand-factory-smoke--three" />
          <div className="brand-factory-ground" />
          <div className="brand-factory-badge">Fertilizer Plant</div>
        </div>
      </div>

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
