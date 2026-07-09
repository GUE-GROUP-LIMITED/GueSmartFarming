import Link from "next/link";

export const metadata = {
  title: "About",
  description:
    "Learn about Gue Smart Farming Ltd and the products and services it offers in Nigeria.",
  alternates: {
    canonical: "/about"
  }
};

export default function AboutPage() {
  return (
    <section className="brand-page-shell">
      <p className="brand-kicker">ABOUT</p>
      <h1 className="brand-page-title">GUE Smart Farming Ltd</h1>
      <p className="brand-page-copy">
        GUE Smart Farming Ltd is a Nigerian agribusiness company and a subsidiary of Gue Group
        Limited. We focus on practical products and services for farmers, livestock owners, and
        food producers.
      </p>
      <p className="brand-page-copy">
        Our work covers crop production, livestock farming, aquaculture, feed, fertilizer, and
        product supply.
      </p>
      <div className="brand-actions">
        <Link href="/feed" className="brand-btn">Explore Feed Mill</Link>
        <Link href="/" className="brand-btn brand-btn-ghost">Back Home</Link>
      </div>
    </section>
  );
}
