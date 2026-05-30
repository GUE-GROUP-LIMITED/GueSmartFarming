import "./globals.css";
import Link from "next/link";
import SiteHeaderNav from "./components/SiteHeaderNav";

export const metadata = {
  title: "Gue Smart Farming Limited",
  description: "Gue Smart Farming Limited public website and shop."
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
                <a href="https://wa.me/2349041157068" target="_blank" rel="noreferrer">WhatsApp</a>
              </div>
            </section>
          </div>

          <div className="site-footer__legal">
            <p>© {new Date().getFullYear()} Gue Smart Farming Limited. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
