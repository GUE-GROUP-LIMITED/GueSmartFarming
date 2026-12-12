import "./globals.css";
import Link from "next/link";
import Script from "next/script";
import SiteHeaderNav from "./components/SiteHeaderNav";
import GsapMotion from "./components/GsapMotion";
import { IconChat, IconMail, IconPhone, IconPin } from "./components/GueIcons";
import { contactDetails } from "./site-data";
import { siteUrl } from "./site-config";

const gaMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Gue Smart Farming Limited | RC 9478818",
    template: "%s | Gue Smart Farming Limited"
  },
  description: "Gue Smart Farming Limited — crop production, livestock farming, aquaculture, feed mill, organic fertilizer, and smart farming technologies in Makurdi, Benue State, Nigeria. Subsidiary of Gue Group Limited.",
  applicationName: "Gue Smart Farming Limited",
  category: "Agriculture",
  alternates: {
    canonical: "/"
  },
  keywords: [
    "Gue Smart Farming",
    "feed mill Nigeria",
    "livestock farming Benue",
    "aquaculture Nigeria",
    "organic fertilizer",
    "broiler feed",
    "fish feed",
    "pig feed",
    "Makurdi"
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  },
  openGraph: {
    title: "Gue Smart Farming Limited",
    description: "Integrated feed production, livestock, and organic fertilizer systems — Makurdi, Benue State, Nigeria.",
    type: "website",
    url: siteUrl,
    siteName: "Gue Smart Farming Limited",
    locale: "en_NG",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Gue Smart Farming Limited"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Gue Smart Farming Limited",
    description: "Integrated feed production, livestock, and organic fertilizer systems — Makurdi, Benue State, Nigeria.",
    images: ["/og-image.svg"]
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION || undefined,
    other: {
      "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION || undefined
    }
  },
  icons: {
    icon: "/gue-icon-192.png",
    shortcut: "/gue-icon-192.png",
    apple: "/gue-icon-192.png"
  }
};

export default function RootLayout({ children }) {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Gue Smart Farming Limited",
    legalName: "Gue Smart Farming Limited",
    url: siteUrl,
    email: contactDetails.email,
    telephone: "+2349041157068",
    description:
      "Integrated feed production, livestock farming, aquaculture, and organic fertilizer systems in Nigeria.",
    logo: `${siteUrl}/gue-logo.png`,
    sameAs: [
      "https://www.guegroup.com",
      "https://cyber.guegroup.com",
      "https://realty.guegroup.com"
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: contactDetails.headOfficeStreet,
      addressLocality: "Makurdi",
      addressRegion: "Benue",
      addressCountry: "NG"
    }
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Gue Smart Farming Limited",
    url: siteUrl,
    inLanguage: "en"
  };

  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <SiteHeaderNav />
        </header>
        <main className="site-main">{children}</main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />

        <footer className="site-footer">
          <div className="wrap">
            <Link href="/" className="logo footer-logo" aria-label="Gue Smart Farming home">
              <img src="/gue-logo.png" alt="" />
              GUE <em>SMART FARMING</em>
            </Link>
            <div className="cols">
              <div>
                <h4>Quick Link</h4>
                <ul>
                  <li><Link href="/">Home</Link></li>
                  <li><Link href="/about">About us</Link></li>
                  <li><Link href="/feed">Feed Mill</Link></li>
                  <li><Link href="/farm">Farm</Link></li>
                  <li><Link href="/fertilizer">Fertilizer</Link></li>
                  <li><Link href="/shop">Shop</Link></li>
                  <li><Link href="/contact">Contact</Link></li>
                </ul>
              </div>

              <div>
                <h4>GUE Group</h4>
                <ul>
                  <li><a href="https://www.guegroup.com" target="_blank" rel="noreferrer">Gue Group Limited</a></li>
                  <li><a href="https://cyber.guegroup.com" target="_blank" rel="noreferrer">Gue Cyber Limited</a></li>
                  <li><a href="https://realty.guegroup.com" target="_blank" rel="noreferrer">Gue Realty</a></li>
                </ul>
              </div>

              <div>
                <h4>Contact</h4>
                <ul>
                  <li><IconPhone /><a href={contactDetails.phoneHref}>{contactDetails.phoneLabel}</a></li>
                  <li><IconMail /><a href={contactDetails.emailHref}>{contactDetails.email}</a></li>
                  <li><IconPin /><span><strong>Head Office:</strong> {contactDetails.headOfficeAddress}</span></li>
                  <li><IconPin /><span><strong>Farm Facility:</strong> {contactDetails.farmFacilityAddress}</span></li>
                </ul>
              </div>

              <div>
                <h4>Legal</h4>
                <ul>
                  <li><Link href="/privacy">Privacy Policy</Link></li>
                  <li><Link href="/terms">Terms of Service</Link></li>
                  <li><Link href="/portal">Farmer Portal</Link></li>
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
              <a href={contactDetails.headOfficeMapHref} target="_blank" rel="noreferrer" aria-label="Open head office map">
                <IconPin />
              </a>
              <div className="cp">
                © {new Date().getFullYear()} GUE Smart Farming Ltd · RC 9478818 · Tax ID: 2620717638582 ·
                Subsidiary of Gue Group Limited (RC 7501599) · Nigeria ·{" "}
                <a className="footer-email" href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a>
              </div>
            </div>
          </div>
        </footer>

        <GsapMotion />

        {gaMeasurementId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
              strategy="afterInteractive"
            />
            <Script id="gtag-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaMeasurementId}', { page_path: window.location.pathname });
              `}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
