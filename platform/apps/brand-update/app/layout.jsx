import "./globals.css";
import Link from "next/link";
import SiteHeaderNav from "./components/SiteHeaderNav";

export const metadata = {
  title: "Gue Smart Farming Limited | RC 9478818",
  description: "Gue Smart Farming Limited — crop production, livestock farming, aquaculture, feed mill, organic fertilizer, and smart farming technologies in Wannune, Benue State, Nigeria. Subsidiary of Gue Group Limited.",
  keywords: "Gue Smart Farming, feed mill Nigeria, livestock farming Benue, aquaculture Nigeria, organic fertilizer, broiler feed, fish feed, pig feed, Wannune",
  openGraph: {
    title: "Gue Smart Farming Limited",
    description: "Integrated feed production, livestock, and organic fertilizer systems — Wannune, Benue State, Nigeria.",
    type: "website",
    url: "https://www.guesmartfarming.com",
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center">
              <img className="header-logo" src="/logo-packaging-final.png" alt="Gue Smart Farming Limited logo" />
            </div>
            <SiteHeaderNav />
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>

        <footer className="site-footer">
          <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 md:grid-cols-3">
            <section>
              <img className="footer-logo" src="/logo-packaging-final.png" alt="Gue Smart Farming Limited logo" />
              <h3>Gue Smart Farming Limited</h3>
              <p>
                Integrated feed production, livestock farming, and organic fertilizer systems built
                for sustainable agriculture in Nigeria.
              </p>
              <p style={{marginTop:'0.5rem', fontSize:'0.72rem', color:'#58706a', fontFamily:"'JetBrains Mono', monospace", lineHeight:1.6}}>
                RC 9478818 · Tax ID: 2620717638582<br/>
                Registered 10 April 2026 · Nigeria<br/>
                Subsidiary of Gue Group Limited (RC 7501599)
              </p>
            </section>

            <section>
              <h3>Quick Links</h3>
              <div className="footer-links">
                <Link href="/">Home</Link>
                <Link href="/#shop">Shop</Link>
                <Link href="/portal">Farmer Portal</Link>
                <Link href="/#contact">Contact</Link>
              </div>
            </section>

            <section>
              <h3>Contact</h3>
              <div className="footer-links">
                <a href="tel:+2349041157068">0904 115 7068</a>
                <a href="mailto:info@guesmartfarming.com">info@guesmartfarming.com</a>
                <a href="https://wa.me/2349041157068" target="_blank" rel="noreferrer">WhatsApp Order</a>
                <a href="https://maps.google.com/?q=HVCH%2B482%2C%20Wannune%20981107%2C%20Benue%2C%20Nigeria" target="_blank" rel="noreferrer">
                  Wannune, Benue State
                </a>
              </div>
            </section>
          </div>

          <div className="site-footer__legal">
            <p>© {new Date().getFullYear()} Gue Smart Farming Limited (RC 9478818) · All rights reserved</p>
          </div>

          {/* Gue Group identity strip */}
          <div className="site-footer__group">
            <div className="site-footer__group-inner">
              <div className="site-footer__group-text">
                <strong>Part of Gue Group Limited (RC 7501599)</strong>
                Gue Smart Farming · Gue Cyber · GUE Engineering · GUE Realty · GUE Educational · GUE Mobility · GUE Industrial Parks
              </div>
              <div className="site-footer__group-links">
                <a href="https://www.guegroup.com" target="_blank" rel="noreferrer">guegroup.com</a>
                <a href="https://www.guecyber.ng" target="_blank" rel="noreferrer">Gue Cyber</a>
                <a href="https://www.guerealty.com" target="_blank" rel="noreferrer">Gue Realty</a>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
