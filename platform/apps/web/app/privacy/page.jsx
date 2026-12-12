import { contactDetails } from "../site-data";

export const metadata = {
  title: "Privacy Policy",
  description:
    "Privacy policy for Gue Smart Farming Limited website, services, and customer communication.",
  alternates: {
    canonical: "/privacy"
  }
};

export default function PrivacyPage() {
  return (
    <section className="brand-page-shell">
      <div className="sec" style={{ paddingTop: 0, marginBottom: "2rem" }}>
        <span className="tag">Legal</span>
        <h1>Privacy Policy</h1>
      </div>

      <article className="access-card" style={{ maxWidth: "52rem", margin: "0 auto" }}>
        <p className="brand-page-copy">
          Gue Smart Farming Limited collects only the information required to process requests,
          support customer communication, and deliver agricultural services.
        </p>
        <p className="brand-page-copy">
          We do not sell personal data. Information is processed for order fulfillment,
          account management, customer support, and legal compliance.
        </p>
        <p className="brand-page-copy">
          For privacy requests, contact{" "}
          <a href={`mailto:${contactDetails.email}`} style={{ color: "var(--green)", fontWeight: 600 }}>
            {contactDetails.email}
          </a>
          .
        </p>
      </article>
    </section>
  );
}
