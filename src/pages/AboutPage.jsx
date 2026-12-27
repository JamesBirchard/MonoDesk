import { Link } from 'react-router-dom';
import './AboutPage.css';

const PRINCIPLES = [
  {
    index: '01',
    title: 'Function Before Ornament',
    text: 'Every chamfer, rotary dial, and weighted base exists to improve daily ergonomics—nothing is added purely for visual trend.',
  },
  {
    index: '02',
    title: 'Honest Materials',
    text: 'We favor bead-blasted 6063 aluminum, powder-coated steel, and dense merino wool felt over glossy plastics that scuff and age poorly.',
  },
  {
    index: '03',
    title: 'Cohesive Studio Palette',
    text: 'All twelve essentials share the same quiet monochrome finish system so keyboards, lamps, and trays feel built for one another.',
  },
];

export default function AboutPage() {
  return (
    <div className="about-page">
      {/* Header / Intro */}
      <section className="about-hero">
        <div className="container about-hero-grid">
          <div>
            <span className="eyebrow">Studio · Est. 2026</span>
            <h1 className="about-title">
              Built for calm desks and deep focus.
            </h1>
            <p className="about-lead">
              MonoDesk started from a simple frustration: most desk hardware
              either shouts for attention with harsh RGB lighting or feels
              disposable. We set out to design a disciplined, monochrome system
              of everyday tools that recede into the background while you work.
            </p>
            <div className="about-actions">
              <Link to="/shop" className="btn btn-primary">
                Explore the Catalog
              </Link>
              <Link to="/contact" className="btn btn-outline">
                Get in Touch
              </Link>
            </div>
          </div>

          <div className="about-hero-media">
            <img
              src="https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=1000&q=80"
              alt="Minimalist MonoDesk studio workspace"
              className="about-hero-img"
            />
          </div>
        </div>
      </section>

      {/* Design Principles */}
      <section className="about-section">
        <div className="container">
          <div className="about-section-head">
            <span className="eyebrow">01 / Design Philosophy</span>
            <h2 className="about-section-title">Three guiding principles.</h2>
          </div>

          <div className="principles-grid">
            {PRINCIPLES.map((item) => (
              <article key={item.index} className="principle-card">
                <span className="sku-badge principle-index">{item.index}</span>
                <h3 className="principle-title">{item.title}</h3>
                <p className="principle-text">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Studio Metrics Band */}
      <section className="about-metrics-band">
        <div className="container metrics-grid">
          <div className="metric-box">
            <span className="metric-num">12</span>
            <span className="metric-desc">Focused hardware essentials</span>
          </div>
          <div className="metric-box">
            <span className="metric-num">6063</span>
            <span className="metric-desc">CNC-machined aluminum grade</span>
          </div>
          <div className="metric-box">
            <span className="metric-num">2 YR</span>
            <span className="metric-desc">Limited hardware warranty</span>
          </div>
          <div className="metric-box">
            <span className="metric-num">$150</span>
            <span className="metric-desc">Free express shipping threshold</span>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="about-section">
        <div className="container about-cta-card">
          <div>
            <span className="eyebrow">Portfolio Note</span>
            <h2 className="about-cta-title">
              Ready to upgrade your workspace?
            </h2>
            <p className="about-cta-text">
              Browse the full collection or test the cart and wishlist flow—this
              storefront is built as a React &amp; React Router showcase.
            </p>
          </div>
          <Link to="/shop" className="btn btn-accent">
            Shop MonoDesk &rarr;
          </Link>
        </div>
      </section>
    </div>
  );
}