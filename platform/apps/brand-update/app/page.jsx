export default function HomePage() {
  return (
    <>
      <section className="page-hero compact-hero">
        <div className="page-hero__content">
          <p className="eyebrow">Brand Update Preview</p>
          <h2>Gue Smart Farming Brand Experience</h2>
          <p>
            This standalone preview app runs the updated brand identity so the team
            can review visual direction separately from the main production app.
          </p>
          <div className="hero-actions">
            <a className="btn" href="#sections">View Sections</a>
            <a className="btn btn-outline" href="#contact">Contact Block</a>
          </div>
        </div>
      </section>

      <section id="sections" className="site-section">
        <div className="section-heading">
          <span className="section-kicker">Group Identity</span>
          <h2 className="section-title">Core Brand Blocks</h2>
          <p className="section-copy">
            Updated tokens, typography accents, and footer identity strip are active
            in this isolated preview.
          </p>
        </div>

        <div className="content-grid">
          <article className="feature-card">
            <h3>Header Signature</h3>
            <p>Gradient identity line and lighter branded shell.</p>
          </article>
          <article className="feature-card">
            <h3>Group Footer</h3>
            <p>Subsidiary context with corporate links and legal text.</p>
          </article>
          <article className="feature-card">
            <h3>Visual Rhythm</h3>
            <p>Kicker labels, serif hierarchy, and expanded spacing system.</p>
          </article>
        </div>
      </section>

      <section id="contact" className="site-section">
        <div className="split-panel">
          <div className="contact-card">
            <h4>Review Contact</h4>
            <p>Phone: 0904 115 7068</p>
            <a href="mailto:info@guesmartfarming.com">info@guesmartfarming.com</a>
            <a href="https://maps.google.com/?q=HVCH%2B482%2C%20Wannune%20981107%2C%20Benue%2C%20Nigeria" target="_blank" rel="noreferrer">
              Wannune, Benue State
            </a>
          </div>
          <img
            className="showcase-image"
            src="/bags.png"
            alt="Gue Smart Farming product lineup"
          />
        </div>
      </section>
    </>
  );
}
