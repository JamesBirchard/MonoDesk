import { Link } from 'react-router-dom';
import './NotFoundPage.css';

export default function NotFoundPage() {
  return (
    <section className="not-found-page">
      <div className="container">
        <div className="not-found-card">
          <span className="sku-badge not-found-badge">ERROR 404</span>
          <h1 className="not-found-title">Page not found</h1>
          <p className="not-found-text">
            The route you requested doesn&apos;t exist or may have been moved.
            Head back to the storefront to keep exploring.
          </p>
          <div className="not-found-actions">
            <Link to="/" className="btn btn-primary">
              Back to Home
            </Link>
            <Link to="/shop" className="btn btn-outline">
              Browse Shop
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}