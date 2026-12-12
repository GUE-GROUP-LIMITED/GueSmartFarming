import { contactDetails } from "../site-data";

export const metadata = {
  title: "Terms of Service",
  description:
    "Terms of service for using Gue Smart Farming Limited website, products, and related services.",
  alternates: {
    canonical: "/terms"
  }
};

export default function TermsPage() {
  return (
    <section className="brand-page-shell brand-page-flow">
      <p className="brand-kicker">LEGAL</p>
      <h1 className="brand-page-title">Terms of Service</h1>
      <p className="brand-page-copy">
        By using this website, you agree to lawful use, accurate account details,
        and compliance with order, payment, and delivery terms communicated by Gue Smart Farming Limited.
      </p>
      <p className="brand-page-copy">
        Product availability, pricing, and delivery schedules may change based on operations,
        stock levels, and logistics constraints.
      </p>
      <p className="brand-page-copy">
        For contractual and service questions, contact {contactDetails.email}.
      </p>
    </section>
  );
}
