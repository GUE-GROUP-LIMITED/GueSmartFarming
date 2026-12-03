import Link from "next/link";
import { websiteSections } from "../site-data";
import { IconArrow, IconFish, IconHeart, IconPig } from "../components/GueIcons";

export const metadata = {
  title: "Farm",
  description:
    "Explore poultry, fish, and pig farming services from Gue Smart Farming.",
  alternates: {
    canonical: "/farm"
  }
};

const cardIcons = {
  "Poultry Units": IconHeart,
  "Fish Ponds": IconFish,
  "Piggery": IconPig
};

export default function FarmPage() {
  const farm = websiteSections.find((section) => section.id === "farm");

  if (!farm) {
    return null;
  }

  return (
    <section className="brand-page-shell">
      <div className="sec" style={{ paddingTop: 0 }}>
        <span className="tag">Farm</span>
        <h1>{farm.title}</h1>
        <p className="brand-page-copy" style={{ margin: "14px auto 0", maxWidth: "44rem" }}>
          An integrated farm system raising broilers, layers, catfish, and pigs — managed for
          quality yield and steady local supply.
        </p>
      </div>

      <div className="grid3" style={{ marginTop: "2rem" }}>
        {farm.cards.map((card) => {
          const Icon = cardIcons[card.title] || IconHeart;
          return (
            <div className="fc" key={card.title}>
              <span className="ic">
                <Icon />
              </span>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
              <Link className="go" href="/contact" aria-label={`Enquire about ${card.title}`}>
                <IconArrow />
              </Link>
            </div>
          );
        })}
      </div>

      <div className="sec" style={{ paddingTop: "3rem" }}>
        <div className="brand-actions brand-center">
          <Link className="btn l" href="/portal">Farmer Portal <b><IconArrow /></b></Link>
          <Link className="btn d" href="/contact">Partner With Us <b><IconArrow /></b></Link>
        </div>
      </div>
    </section>
  );
}
