import Link from "next/link";
import { websiteSections } from "../site-data";
import { IconArrow, IconCart, IconLeafBig, IconSparkle } from "../components/GueIcons";

export const metadata = {
  title: "Fertilizer",
  description:
    "Organic fertilizer products made for healthier crops and better harvests.",
  alternates: {
    canonical: "/fertilizer"
  }
};

const cardIcons = {
  "Manure Recycling": IconLeafBig,
  "Compost Products": IconSparkle,
  "Bio Fertilizer": IconCart
};

export default function FertilizerPage() {
  const fertilizer = websiteSections.find((section) => section.id === "fertilizer");

  if (!fertilizer) {
    return null;
  }

  return (
    <section className="brand-page-shell">
      <div className="sec" style={{ paddingTop: 0 }}>
        <span className="tag">Fertilizer</span>
        <h1>{fertilizer.title}</h1>
        <p className="brand-page-copy" style={{ margin: "14px auto 0", maxWidth: "44rem" }}>
          Our fertilizer plant turns farm by-products into dependable soil nutrition for healthier
          crops, stronger roots, and more sustainable harvests.
        </p>
      </div>

      <div
        className="brand-fertilizer-hero"
        style={{ marginTop: "2rem", gridTemplateColumns: "1fr" }}
      >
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

      <div className="grid3" style={{ marginTop: "2rem" }}>
        {fertilizer.cards.map((card) => {
          const Icon = cardIcons[card.title] || IconLeafBig;
          return (
            <div className="fc" key={card.title}>
              <span className="ic">
                <Icon />
              </span>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
              <Link className="go" href="/shop" aria-label={`Shop ${card.title}`}>
                <IconArrow />
              </Link>
            </div>
          );
        })}
      </div>

      <div className="sec" style={{ paddingTop: "3rem" }}>
        <div className="brand-actions brand-center">
          <Link className="btn l" href="/shop">Shop Fertilizer <b><IconArrow /></b></Link>
          <Link className="btn d" href="/contact">Bulk Supply <b><IconArrow /></b></Link>
        </div>
      </div>
    </section>
  );
}
