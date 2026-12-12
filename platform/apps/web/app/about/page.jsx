import Link from "next/link";
import {
  IconArrow,
  IconBook,
  IconCart,
  IconFish,
  IconHeart,
  IconLeafBig,
  IconMail,
  IconPig,
  IconSparkle
} from "../components/GueIcons";

export const metadata = {
  title: "About",
  description:
    "Learn about Gue Smart Farming Ltd and the products and services it offers in Nigeria.",
  alternates: {
    canonical: "/about"
  }
};

const services = [
  {
    icon: IconLeafBig,
    title: "Crop Production",
    text: "Cultivation of grains, vegetables, fruits, and agricultural produce for local supply and export.",
    href: "/farm"
  },
  {
    icon: IconHeart,
    title: "Livestock Farming",
    text: "Poultry, cattle farming, and animal husbandry operations managed for quality yield.",
    href: "/farm"
  },
  {
    icon: IconFish,
    title: "Aquaculture",
    text: "Fish farming operations producing quality seafood for consumption and distribution.",
    href: "/farm"
  },
  {
    icon: IconCart,
    title: "Processing & Packaging",
    text: "Processing, packaging, and storage of agricultural products for human and animal consumption.",
    href: "/feed"
  },
  {
    icon: IconSparkle,
    title: "Smart Farming Tech",
    text: "Automation, irrigation systems, and data-driven solutions for improved farm efficiency.",
    href: "/fertilizer"
  },
  {
    icon: IconMail,
    title: "Export & Trade",
    text: "Export of agricultural products and regional and international agricultural trade operations.",
    href: "/contact"
  }
];

const facts = [
  ["RC Number", "9478818"],
  ["Tax ID", "2620717638582"],
  ["Registered", "10 April 2026"],
  ["Headquarters", "Makurdi, Benue State"],
  ["Parent Company", "Gue Group Limited (RC 7501599)"],
  ["Focus", "Feed · Livestock · Fertilizer"]
];

export default function AboutPage() {
  return (
    <section className="brand-page-shell">
      <div className="sec" style={{ paddingTop: 0 }}>
        <span className="tag">About Us</span>
        <h1>GUE Smart Farming Ltd</h1>
        <p className="brand-page-copy" style={{ margin: "14px auto 0", maxWidth: "44rem" }}>
          A Nigerian agribusiness company and a subsidiary of Gue Group Limited — growing practical
          products and services for farmers, livestock owners, and food producers.
        </p>
      </div>

      <div className="about" style={{ marginTop: "2rem" }}>
        <p className="lead">
          Our work covers <span className="hl">crop production</span>,{" "}
          <span className="hl">livestock farming</span>, <span className="hl">aquaculture</span>,{" "}
          <span className="hl">feed milling</span>, and{" "}
          <span className="hl">organic fertilizer</span> — an integrated system built for
          dependable quality.
        </p>
        <p className="sm">
          From our farm in Ugondo, Makurdi, Benue State, we combine careful farming practices with modern
          processing to deliver feed, fertilizer, and livestock products farmers can trust.
        </p>
        <Link className="btn l" href="/contact">
          Work With Us <b><IconArrow /></b>
        </Link>
        <i className="fl a" />
        <i className="fl b" />
        <i className="fl c" />
        <i className="fl d" />
      </div>

      <div className="sec">
        <span className="tag">What We Do</span>
        <h2>Our Services</h2>
        <div className="grid3">
          {services.map((service) => (
            <div className="fc" key={service.title}>
              <span className="ic">
                <service.icon />
              </span>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <Link className="go" href={service.href} aria-label={`More about ${service.title}`}>
                <IconArrow />
              </Link>
            </div>
          ))}
        </div>
      </div>

      <div className="sec">
        <span className="tag">Company Facts</span>
        <h2>Registered &amp; Growing</h2>
        <div className="cols" style={{ marginTop: "1.75rem", textAlign: "left" }}>
          <ul style={{ display: "grid", gap: "10px", flex: "1 1 320px" }}>
            {facts.map(([label, value]) => (
              <li key={label}>
                <strong style={{ color: "var(--ink)", minWidth: "9.5rem", display: "inline-block" }}>
                  {label}
                </strong>
                <span style={{ color: "var(--muted)" }}>{value}</span>
              </li>
            ))}
          </ul>
          <div style={{ flex: "1 1 260px", display: "flex", flexDirection: "column", gap: "10px" }}>
            <Link className="btn d" href="/feed">
              Explore Feed Mill <b><IconArrow /></b>
            </Link>
            <Link className="btn l" href="/shop">
              Visit Shop <b><IconArrow /></b>
            </Link>
            <Link className="btn btn-outline" href="/portal">
              Farmer Portal
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
