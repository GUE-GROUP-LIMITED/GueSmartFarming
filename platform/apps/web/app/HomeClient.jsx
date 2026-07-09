"use client";

import Link from "next/link";

export default function HomeClient() {
  return (
    <div className="brand-home">
      <section className="brand-hero">
        <div className="brand-hero-bg" />
        <div className="brand-hero-topbar" />
        <div className="brand-hero-grid" />
        <div className="brand-hero-inner">
          <p className="brand-eyebrow"><span className="brand-pulse" />NIGERIA | RC 9478818 | A GUE GROUP COMPANY</p>
          <h1>
            Smart Farming for
            <span> Nigeria&apos;s Future.</span>
          </h1>
          <p className="brand-hero-sub">
            GUE Smart Farming Ltd engages in crop production, livestock farming, aquaculture,
            smart farming technologies, agricultural processing, and export, supplying quality
            produce for human and animal consumption across Nigeria and beyond.
          </p>
          <div className="brand-actions">
            <Link href="/contact" className="brand-btn">Get in Touch</Link>
            <Link href="/feed" className="brand-btn brand-btn-ghost">View Services</Link>
          </div>
          <div className="brand-pills">
            <span>Crop Production</span>
            <span>Livestock Farming</span>
            <span>Aquaculture</span>
            <span>Processing</span>
            <span>Smart Technology</span>
            <span>Export</span>
          </div>
        </div>
      </section>

      <div className="brand-trust">
        <span>CAC Registered | RC 9478818</span>
        <span>Subsidiary of Gue Group Limited</span>
        <span>Registered 10 April 2026</span>
        <span>Tax ID: 2620717638582</span>
      </div>

      <section id="about" className="brand-section brand-section-alt">
        <p className="brand-kicker">ABOUT</p>
        <h2>GUE Smart Farming Ltd</h2>
        <p className="brand-lead">
          GUE Smart Farming Ltd (RC 9478818) is a privately incorporated Nigerian company
          and a subsidiary of Gue Group Limited (RC 7501599). Registered on 10 April 2026,
          we operate across crop production, livestock, aquaculture, processing, smart farming,
          and export.
        </p>

        <div className="brand-timeline">
          <div className="brand-timeline-year">2026</div>
          <div className="brand-timeline-card">
            <h3>Gue Smart Farming Ltd</h3>
            <p>RC 9478818 | April 2026</p>
            <p>
              Incorporated under CAMA 2020 to deliver integrated agricultural systems
              for sustainable growth.
            </p>
            <Link href="/about" className="brand-inline-link">Read full company profile</Link>
          </div>
        </div>
      </section>

      <section className="brand-section" id="services">
        <p className="brand-kicker">WHAT WE DO</p>
        <h2>Our Services</h2>
        <p className="brand-lead">
          Practical, delivery-focused services rooted in our MEMART objects and built to
          create real value for clients and communities.
        </p>

        <div className="brand-service-grid">
          <article className="brand-service-card brand-service-tone-0">
            <h3>Crop Production</h3>
            <p>Cultivation of grains, vegetables, fruits, and agricultural produce for local supply and export.</p>
          </article>
          <article className="brand-service-card brand-service-tone-1">
            <h3>Livestock Farming</h3>
            <p>Poultry, cattle farming, and animal husbandry operations managed for quality yield.</p>
          </article>
          <article className="brand-service-card brand-service-tone-2">
            <h3>Aquaculture</h3>
            <p>Fish farming operations producing quality seafood for consumption and distribution.</p>
          </article>
          <article className="brand-service-card brand-service-tone-3">
            <h3>Processing & Packaging</h3>
            <p>Processing, packaging, and storage of agricultural products for human and animal consumption.</p>
          </article>
          <article className="brand-service-card brand-service-tone-0">
            <h3>Smart Farming Tech</h3>
            <p>Automation, irrigation systems, and data-driven solutions for improved farm efficiency.</p>
          </article>
          <article className="brand-service-card brand-service-tone-1">
            <h3>Export & Trade</h3>
            <p>Export of agricultural products and regional and international agricultural trade operations.</p>
          </article>
        </div>

        <div className="brand-actions">
          <Link href="/feed" className="brand-btn">Feed Mill</Link>
          <Link href="/farm" className="brand-btn brand-btn-ghost">Farm</Link>
          <Link href="/fertilizer" className="brand-btn brand-btn-ghost">Fertilizer</Link>
          <Link href="/shop" className="brand-btn brand-btn-ghost">Shop</Link>
        </div>
      </section>

      <section className="brand-group-strip">
        <div className="brand-group-body">
          <p className="brand-kicker">PART OF THE GROUP</p>
          <h3>A Subsidiary of Gue Group Limited</h3>
          <p>
            GUE Smart Farming operates under Gue Group Limited alongside Gue Cyber,
            GUE Engineering, GUE Realty, GUE Educational, GUE Mobility, and GUE Industrial Parks.
          </p>
        </div>
        <div className="brand-group-links">
          <a href="https://www.guegroup.com" target="_blank" rel="noreferrer">Gue Group</a>
          <a href="https://www.guecyber.ng" target="_blank" rel="noreferrer">Gue Cyber</a>
        </div>
      </section>

      <section className="brand-section brand-contact" id="contact">
        <p className="brand-kicker">GET IN TOUCH</p>
        <h2>Ready to Work With Us?</h2>
        <p className="brand-lead">
          Contact us to discuss your requirements and receive a practical response.
        </p>

        <div className="brand-actions brand-center">
          <Link className="brand-btn" href="/contact">Contact Page</Link>
          <Link className="brand-btn brand-btn-ghost" href="/shop">Open Shop</Link>
          <Link className="brand-btn brand-btn-ghost" href="/portal">Farmer Portal</Link>
        </div>
      </section>
    </div>
  );
}
