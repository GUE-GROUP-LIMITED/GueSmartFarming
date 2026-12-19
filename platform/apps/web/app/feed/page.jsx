import Link from "next/link";
import Image from "next/image";
import { websiteSections } from "../site-data";
import { IconArrow, IconFish, IconHeart, IconPig } from "../components/GueIcons";

export const metadata = {
  title: "Feed Mill",
  description:
    "Explore Gue Smart Farming feed mill products for poultry, fish, and pigs.",
  alternates: {
    canonical: "/feed"
  }
};

const cardIcons = {
  "Poultry Feed": IconHeart,
  "Fish Feed": IconFish,
  "Pig Feed": IconPig
};

export default function FeedPage() {
  const feed = websiteSections.find((section) => section.id === "feed");

  if (!feed) {
    return null;
  }

  return (
    <section className="brand-page-shell">
      <div className="sec" style={{ paddingTop: 0 }}>
        <span className="tag">Feed Mill</span>
        <h1>{feed.title}</h1>
        <p className="brand-page-copy" style={{ margin: "14px auto 0", maxWidth: "44rem" }}>
          Quality feeds made from carefully selected local ingredients — formulated for healthy
          growth and dependable farm performance.
        </p>
      </div>

      {feed.image ? (
        <Image
          className="brand-showcase"
          src={feed.image}
          alt={feed.imageAlt}
          width={1200}
          height={675}
          sizes="(max-width: 900px) 100vw, 80vw"
        />
      ) : null}

      <div className="grid3" style={{ marginTop: "2rem" }}>
        {feed.cards.map((card) => {
          const Icon = cardIcons[card.title] || IconHeart;
          return (
            <div className="fc" key={card.title}>
              <span className="ic">
                <Icon />
              </span>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
              <Link className="go" href="/shop" aria-label={`Order ${card.title}`}>
                <IconArrow />
              </Link>
            </div>
          );
        })}
      </div>

      <div className="sec" style={{ paddingTop: "3rem" }}>
        <div className="brand-actions brand-center">
          <Link className="btn l" href="/shop">Order Feed <b><IconArrow /></b></Link>
          <Link className="btn d" href="/contact">Bulk Orders <b><IconArrow /></b></Link>
        </div>
      </div>
    </section>
  );
}
