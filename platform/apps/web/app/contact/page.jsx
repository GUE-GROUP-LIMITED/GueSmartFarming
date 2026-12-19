import Link from "next/link";
import Image from "next/image";
import { contactDetails } from "../site-data";
import {
  IconArrow,
  IconChat,
  IconMail,
  IconPhone,
  IconPin
} from "../components/GueIcons";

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
      <div className="sec" style={{ paddingTop: 0 }}>
        <span className="tag">Contact</span>
        <h1>Get in Touch</h1>
        <p className="brand-page-copy" style={{ margin: "14px auto 0", maxWidth: "44rem" }}>
          Have a question about feed, fertilizer, or farm partnerships? Reach our team directly —
          we respond with practical answers.
        </p>
      </div>

      <div className="contact" style={{ marginTop: "2rem" }}>
        <div className="gt">
          <Link className="logo" href="/">
            <Image src="/logo-optimized.png" alt="Gue Smart Farming logo" width={38} height={48} />
            GUE <em>Smart Farming</em>
          </Link>
          <h2>We&apos;d love to hear from you</h2>
          <p>
            Whether it&apos;s a product order, a supply question, or a farming partnership — send us
            a message and our team will get back to you.
          </p>
          <a className="btn l" href={contactDetails.whatsappHref} target="_blank" rel="noreferrer">
            Chat on WhatsApp <b><IconArrow /></b>
          </a>
        </div>

        <div className="fr">
          <div className="cols">
            <div>
              <h4>Reach Us</h4>
              <ul>
                <li><IconPhone /><a href={contactDetails.phoneHref}>{contactDetails.phoneLabel}</a></li>
                <li><IconMail /><a href={contactDetails.emailHref}>{contactDetails.email}</a></li>
                <li><IconPin />{contactDetails.address}</li>
              </ul>
            </div>
            <div>
              <h4>Quick Link</h4>
              <ul>
                <li><Link href="/">Home</Link></li>
                <li><Link href="/about">About us</Link></li>
                <li><Link href="/shop">Products</Link></li>
                <li><Link href="/feed">Feed Mill</Link></li>
                <li><Link href="/farm">Farm</Link></li>
                <li><Link href="/fertilizer">Fertilizer</Link></li>
              </ul>
            </div>
            <div>
              <h4>GUE Group</h4>
              <ul>
                <li><a href="https://www.guegroup.com" target="_blank" rel="noreferrer">Gue Group Limited</a></li>
                <li><a href="https://www.guecyber.ng" target="_blank" rel="noreferrer">Gue Cyber Nigeria</a></li>
                <li><a href="https://www.guerealty.com" target="_blank" rel="noreferrer">Gue Realty</a></li>
              </ul>
            </div>
          </div>

          <div className="soc">
            <i className="bl l" />
            <i className="bl r" />
            <a href={contactDetails.whatsappHref} target="_blank" rel="noreferrer" aria-label="WhatsApp">
              <IconChat />
            </a>
            <a href={contactDetails.emailHref} aria-label="Email">
              <IconMail />
            </a>
            <a href={contactDetails.phoneHref} aria-label="Phone">
              <IconPhone />
            </a>
            <a href={contactDetails.mapHref} target="_blank" rel="noreferrer" aria-label="Open map">
              <IconPin />
            </a>
            <div className="cp">
              We typically reply within 24 hours · Wannune, Benue State, Nigeria
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
