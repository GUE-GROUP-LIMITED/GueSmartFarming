import { websiteSections } from "../site-data";

export const metadata = {
  title: "Feed Mill",
  description:
    "Explore Gue Smart Farming feed mill products including poultry, fish, and pig feed formulations.",
  alternates: {
    canonical: "/feed"
  }
};

export default function FeedPage() {
  const feed = websiteSections.find((section) => section.id === "feed");

  if (!feed) {
    return null;
  }

  return (
    <section className="brand-page-shell">
      <p className="brand-kicker">FEED MILL</p>
      <h1 className="brand-page-title">{feed.title}</h1>
      {feed.image ? <img className="brand-showcase" src={feed.image} alt={feed.imageAlt} /> : null}
      <div className="brand-service-grid">
        {feed.cards.map((card, index) => (
          <article key={card.title} className={`brand-service-card brand-service-tone-${index % 3}`}>
            <h3>{card.title}</h3>
            <p>{card.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
