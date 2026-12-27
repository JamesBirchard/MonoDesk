import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES, PRODUCTS } from '../data/products';
import ProductCard from '../components/ProductCard';
import './HomePage.css';
import Reveal from '../components/Reveal'; 
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function HomePage() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState('idle'); // 'idle' | 'error' | 'success'

  const flagship = PRODUCTS[0];
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 4);
  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival).slice(0, 4);

  const handleNewsletterSubmit = (event) => {
    event.preventDefault();
    if (!EMAIL_REGEX.test(newsletterEmail.trim())) {
      setNewsletterStatus('error');
      return;
    }
    setNewsletterStatus('success');
    setNewsletterEmail('');
  };

  return (
    <div className="home-page">
      {/* 1. Asymmetric Hero Section */}
      <Reveal>
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="eyebrow hero-eyebrow">
              <span className="hero-live-dot" aria-hidden="true" />
              Release 04 · Studio Hardware
            </span>
            <h1 className="hero-title">
              Precision tools for calm, focused desks.
            </h1>
            <p className="hero-subtitle">
              Anodized aluminum keyboards, glare-free architectural lighting,
              and tactile accessories engineered to strip distraction away from
              your daily workspace.
            </p>

            <div className="hero-actions">
              <Link to="/shop" className="btn btn-primary">
                Shop Collection
              </Link>
              <Link to="/about" className="btn btn-outline">
                Our Philosophy
              </Link>
            </div>

            <div className="hero-metrics" aria-label="Studio highlights">
              <div className="hero-metric">
                <span className="metric-value">12</span>
                <span className="metric-label">Curated Essentials</span>
              </div>
              <div className="hero-metric">
                <span className="metric-value">6063</span>
                <span className="metric-label">CNC Aluminum</span>
              </div>
              <div className="hero-metric">
                <span className="metric-value">2 YR</span>
                <span className="metric-label">Limited Warranty</span>
              </div>
            </div>
          </div>

          <Link
            to={`/product/${flagship.id}`}
            className="hero-showcase"
            aria-label={`View ${flagship.name}`}
          >
            <div className="hero-showcase-top">
              <span className="sku-badge showcase-sku">{flagship.sku}</span>
              <span className="showcase-tag">Flagship Hardware</span>
            </div>
            <div className="hero-showcase-media">
              <img
                src={flagship.images[0]}
                alt={flagship.name}
                className="hero-showcase-img"
              />
            </div>
            <div className="hero-showcase-footer">
              <div>
                <h2 className="showcase-title">{flagship.name}</h2>
                <p className="showcase-meta">{flagship.category} · Tri-Mode</p>
              </div>
              <span className="showcase-price">${flagship.price}</span>
            </div>
          </Link>
        </div>
      </section>
      </Reveal>

      {/* 2. Featured Categories Strip */}
      <Reveal>
      <section className="home-section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">01 / Browse By System</span>
              <h2 className="section-title">Featured Categories</h2>
            </div>
            <Link to="/shop" className="section-link">
              View All Products &rarr;
            </Link>
          </div>

          <div className="categories-grid">
            {CATEGORIES.map((category, idx) => (
              <Link
                key={category.slug}
                to={`/shop?category=${category.slug}`}
                className="category-card"
              >
                <div className="category-media">
                  <img
                    src={category.image}
                    alt={category.label}
                    className="category-img"
                    loading="lazy"
                  />
                  <span className="category-index">0{idx + 1}</span>
                </div>
                <div className="category-body">
                  <h3 className="category-title">{category.label}</h3>
                  <p className="category-desc">{category.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      </Reveal>

      {/* 3. Best-Selling Products */}
      <Reveal>
      <section className="home-section section-bordered">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">02 / Most Requested</span>
              <h2 className="section-title">Best Sellers</h2>
            </div>
            <Link to="/shop" className="section-link">
              Shop Catalog &rarr;
            </Link>
          </div>

          <div className="product-grid">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
      </Reveal>

      {/* 4. Dark Charcoal Brand Introduction Band */}
      <Reveal>
      <section className="brand-band">
        <div className="container brand-band-grid">
          <div>
            <span className="eyebrow brand-eyebrow">03 / Design Ethos</span>
            <h2 className="brand-band-title">
              Less visual noise. More room to think.
            </h2>
          </div>
          <div className="brand-band-right">
            <p className="brand-band-text">
              Every MonoDesk object shares the same muted material palette—bead-blasted
              aluminum, dense wool felt, and matte steel—with a single signal
              orange accent reserved for controls that matter.
            </p>
            <Link to="/about" className="btn btn-accent">
              Read Our Story
            </Link>
          </div>
        </div>
      </section>
      </Reveal>

      {/* 5. New Arrivals */}
      <Reveal>
      <section className="home-section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">04 / Latest Releases</span>
              <h2 className="section-title">New Arrivals</h2>
            </div>
            <Link to="/shop" className="section-link">
              Explore New Gear &rarr;
            </Link>
          </div>

          <div className="product-grid">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
      </Reveal>

      {/* 6. Promotional Studio Bundle Section */}
      <Reveal>
      <section className="home-section promo-section">
        <div className="container">
          <div className="promo-card">
            <div className="promo-content">
              <span className="eyebrow promo-eyebrow">Studio Offer</span>
              <h2 className="promo-title">
                Free Express Shipping on orders over $150.
              </h2>
              <p className="promo-text">
                Pair the Field 75 Keyboard with a Halo Monitor Light Bar or Wool
                Desk Mat and unlock complimentary shipping automatically inside
                your cart.
              </p>
              <Link to="/shop" className="btn btn-primary">
                Build Your Desk
              </Link>
            </div>
            <div className="promo-media">
              <img
                src='https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=1000&q=80'
                alt="Minimalist MonoDesk workspace setup"
                className="promo-img"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
      </Reveal>
      {/* 7. Newsletter Subscription */}
      <Reveal>
      <section className="newsletter-section">
        <div className="container newsletter-inner">
          <div>
            <span className="eyebrow">Studio Dispatches</span>
            <h2 className="newsletter-title">Stay informed on new releases.</h2>
            <p className="newsletter-sub">
              Occasional notes when new hardware drops or studio batches restock.
            </p>
          </div>

          <form
            className="newsletter-form"
            onSubmit={handleNewsletterSubmit}
            noValidate
          >
            <div className="newsletter-input-row">
              <input
                type="email"
                className="newsletter-input"
                placeholder="you@example.com"
                value={newsletterEmail}
                onChange={(event) => {
                  setNewsletterEmail(event.target.value);
                  if (newsletterStatus !== 'idle') setNewsletterStatus('idle');
                }}
                aria-label="Email address for newsletter"
              />
              <button type="submit" className="btn btn-primary newsletter-btn">
                Subscribe
              </button>
            </div>
            {newsletterStatus === 'error' && (
              <p className="newsletter-msg error" role="alert">
                Please enter a valid email address.
              </p>
            )}
            {newsletterStatus === 'success' && (
              <p className="newsletter-msg success" role="status">
                Subscribed — welcome to MonoDesk Studio dispatches.
              </p>
            )}
          </form>
        </div>
      </section>
      </Reveal>
    </div>
  );
}