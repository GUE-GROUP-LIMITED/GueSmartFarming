import { websiteSections } from "../site-data";

export const metadata = {
  title: "Farm",
  description:
    "Explore poultry, fish, and pig farming services from Gue Smart Farming.",
  alternates: {
    canonical: "/farm"
  }
};

export default function FarmPage() {
  const farm = websiteSections.find((section) => section.id === "farm");

  if (!farm) {
    return null;
  }

  return (
    <section className="brand-page-shell">
      <p className="brand-kicker">FARM</p>
      <h1 className="brand-page-title">{farm.title}</h1>
      <div className="brand-service-grid">
        {farm.cards.map((card, index) => (
          <article key={card.title} className={`brand-service-card brand-service-tone-${index % 3}`}>
            <h3>{card.title}</h3>
            <p>{card.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
