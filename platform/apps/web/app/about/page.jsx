import Link from "next/link";

export const metadata = {
  title: "About",
  description:
    "Learn about Gue Smart Farming Ltd, its registration details, and integrated agriculture operations in Nigeria.",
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
        GUE Smart Farming Ltd (RC 9478818) is a privately incorporated Nigerian company registered
        under CAMA 2020, as a subsidiary of Gue Group Limited (RC 7501599). Registered on 10 April
        2026 with Tax ID 2620717638582.
      </p>
      <p className="brand-page-copy">
        Our operations cover crop production, livestock farming, aquaculture, processing and
        packaging, smart farming technologies, and export activities.
      </p>
      <div className="brand-actions">
        <Link href="/feed" className="brand-btn">Explore Feed Mill</Link>
        <Link href="/" className="brand-btn brand-btn-ghost">Back Home</Link>
      </div>
    </section>
  );
}
