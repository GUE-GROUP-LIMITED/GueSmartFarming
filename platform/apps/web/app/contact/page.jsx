import { contactDetails } from "../site-data";

export const metadata = {
  title: "Contact",
  description:
    "Contact Gue Smart Farming Limited for feed orders, inquiries, and support in Wannune, Benue State, Nigeria.",
  alternates: {
    canonical: "/contact"
  }
};

export default function ContactPage() {
  return (
    <section className="brand-page-shell">
      <p className="brand-kicker">CONTACT</p>
      <h1 className="brand-page-title">Get in Touch</h1>
      <div className="brand-contact-list brand-contact-left">
        <p>Address: {contactDetails.address}</p>
        <p>Phone: <a href={contactDetails.phoneHref}>{contactDetails.phoneLabel}</a></p>
        <p>Email: <a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a></p>
      </div>
      <div className="brand-actions">
        <a className="brand-btn" href={contactDetails.whatsappHref} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
        <a className="brand-btn brand-btn-ghost" href={contactDetails.emailHref}>Send Email</a>
        <a className="brand-btn brand-btn-ghost" href={contactDetails.mapHref} target="_blank" rel="noreferrer">Open Map</a>
      </div>
    </section>
  );
}
