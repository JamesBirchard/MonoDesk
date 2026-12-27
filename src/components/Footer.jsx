import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Column 1: Brand */}
          <div className="footer-brand-col">
            <Link to="/" className="footer-brand">
              <span className="footer-brand-mark" aria-hidden="true">
                MD
              </span>
              <span className="footer-brand-text">
                MONODESK<span className="brand-dot">.</span>
              </span>
            </Link>
            <p className="footer-blurb">
              Minimalist tech and precision desk hardware engineered for calm,
              focused workspaces. Designed as a portfolio showcase.
            </p>
            <span className="footer-sku-note">EST. 2026 · STUDIO EDITION</span>
          </div>

          {/* Column 2: Shop */}
          <div>
            <h3 className="footer-heading">Shop</h3>
            <ul className="footer-list">
              <li>
                <Link to="/shop" className="footer-link">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/shop?category=keyboards" className="footer-link">
                  Keyboards
                </Link>
              </li>
              <li>
                <Link to="/shop?category=lighting" className="footer-link">
                  Lighting
                </Link>
              </li>
              <li>
                <Link to="/shop?category=audio" className="footer-link">
                  Audio
                </Link>
              </li>
              <li>
                <Link to="/shop?category=accessories" className="footer-link">
                  Desk Accessories
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h3 className="footer-heading">Studio</h3>
            <ul className="footer-list">
              <li>
                <Link to="/about" className="footer-link">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="footer-link">
                  Contact &amp; Support
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="footer-link">
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link to="/cart" className="footer-link">
                  Shopping Cart
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Info */}
          <div>
            <h3 className="footer-heading">Support</h3>
            <ul className="footer-list">
              <li className="footer-info-text">support@monodesk.studio</li>
              <li className="footer-info-text">Mon–Fri, 9:00 AM – 6:00 PM</li>
              <li className="footer-info-text">Free Express Shipping $150+</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            &copy; {year} MonoDesk Studio. Demo e-commerce storefront — no real
            payments processed.
          </p>
          <a href="#top" className="footer-top-link">
            Back to top &uarr;
          </a>
        </div>
      </div>
    </footer>
  );
}