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
    <section className="brand-page-shell brand-page-flow">
      <p className="brand-kicker">LEGAL</p>
      <h1 className="brand-page-title">Privacy Policy</h1>
      <p className="brand-page-copy">
        Gue Smart Farming Limited collects only the information required to process requests,
        support customer communication, and deliver agricultural services.
      </p>
      <p className="brand-page-copy">
        We do not sell personal data. Information is processed for order fulfillment,
        account management, customer support, and legal compliance.
      </p>
      <p className="brand-page-copy">
        For privacy requests, contact {contactDetails.email}.
      </p>
    </section>
  );
}
