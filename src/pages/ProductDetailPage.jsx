import { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import QuantityStepper from '../components/QuantityStepper';
import ProductCard from '../components/ProductCard';
import './ProductDetailPage.css';

export default function ProductDetailPage() {
  const { id } = useParams();
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const product = useMemo(
    () => PRODUCTS.find((item) => item.id === id),
    [id]
  );

  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(
    product?.variants[0]?.name || 'Standard'
  );
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  // Reset local selection state when navigating between products
  useEffect(() => {
    setSelectedImageIdx(0);
    setSelectedVariant(product?.variants[0]?.name || 'Standard');
    setQuantity(1);
    setAddedFeedback(false);
  }, [id, product]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    const sameCategory = PRODUCTS.filter(
      (item) =>
        item.categorySlug === product.categorySlug && item.id !== product.id
    );
    const others = PRODUCTS.filter(
      (item) =>
        item.categorySlug !== product.categorySlug && item.id !== product.id
    );
    return [...sameCategory, ...others].slice(0, 4);
  }, [product]);

  // Graceful fallback if someone enters an invalid product URL
  if (!product) {
    return (
      <section className="detail-page">
        <div className="container">
          <div className="detail-not-found">
            <span className="sku-badge">404 · ITEM</span>
            <h1 className="detail-not-found-title">Product not found</h1>
            <p className="detail-not-found-text">
              We couldn&apos;t find a product matching &ldquo;{id}&rdquo;. Browse
              the full catalog to explore available desk hardware.
            </p>
            <div className="detail-not-found-actions">
              <Link to="/shop" className="btn btn-primary">
                Back to Shop
              </Link>
              <Link to="/" className="btn btn-outline">
                Go Home
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }
const saved = isWishlisted(product.id);
const handleAddToCart = () => {
    addToCart(product, selectedVariant, quantity);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  return (
    <section className="detail-page">
      <div className="container">
        {/* Breadcrumb Navigation */}
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/" className="breadcrumb-link">
            Home
          </Link>
          <span className="breadcrumb-sep">/</span>
          <Link to="/shop" className="breadcrumb-link">
            Shop
          </Link>
          <span className="breadcrumb-sep">/</span>
          <Link
            to={`/shop?category=${product.categorySlug}`}
            className="breadcrumb-link"
          >
            {product.category}
          </Link>
          <span className="breadcrumb-sep">/</span>
          <span className="breadcrumb-current">{product.name}</span>
        </nav>

        {/* Main Product Grid */}
        <div className="detail-grid">
          {/* Left Column: Image Gallery */}
          <div className="detail-gallery">
            <div className="detail-main-media">
              <div className="detail-media-badges">
                <span className="sku-badge card-sku">{product.sku}</span>
                {product.isNewArrival && <span className="badge-new">NEW</span>}
              </div>
              <img
                src={product.images[selectedImageIdx] || product.images[0]}
                alt={`${product.name} — view ${selectedImageIdx + 1}`}
                className="detail-main-img"
              />
            </div>

            {product.images.length > 1 && (
              <div
                className="detail-thumbs"
                role="tablist"
                aria-label="Product image angles"
              >
                {product.images.map((imgUrl, idx) => (
                  <button
                    key={imgUrl + idx}
                    type="button"
                    role="tab"
                    aria-selected={idx === selectedImageIdx}
                    className={
                      idx === selectedImageIdx
                        ? 'detail-thumb active'
                        : 'detail-thumb'
                    }
                    onClick={() => setSelectedImageIdx(idx)}
                  >
                    <img
                      src={imgUrl}
                      alt={`${product.name} thumbnail ${idx + 1}`}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Buy Box */}
          <div className="detail-info">
            <div className="detail-meta-row">
              <span className="detail-category">{product.category}</span>
              <span
                className={
                  product.inStock ? 'stock-badge in-stock' : 'stock-badge'
                }
              >
                <span className="stock-dot" aria-hidden="true" />
                {product.inStock ? 'In Stock · Ships in 24h' : 'Out of Stock'}
              </span>
            </div>

            <h1 className="detail-title">{product.name}</h1>

            <div className="detail-price-row">
              <span className="detail-price">${product.price.toFixed(0)}</span>
              <span className="detail-rating">
                &#9733; {product.rating} ({product.reviewCount} reviews)
              </span>
            </div>

            <p className="detail-description">{product.description}</p>

            {/* Variant / Finish Selector */}
            <div className="detail-block">
              <div className="detail-label-row">
                <span className="detail-label">Finish</span>
                <span className="detail-selected-val">{selectedVariant}</span>
              </div>
              <div className="variant-list" role="radiogroup" aria-label="Finish">
                {product.variants.map((variant) => {
                  const isActive = variant.name === selectedVariant;
                  return (
                    <button
                      key={variant.name}
                      type="button"
                      role="radio"
                      aria-checked={isActive}
                      className={
                        isActive ? 'variant-btn active' : 'variant-btn'
                      }
                      onClick={() => setSelectedVariant(variant.name)}
                    >
                      <span
                        className="variant-swatch"
                        style={{ backgroundColor: variant.hex }}
                        aria-hidden="true"
                      />
                      <span>{variant.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & Add to Cart Row */}
            <div className="detail-actions">
              <QuantityStepper
                value={quantity}
                onChange={setQuantity}
                ariaLabel={`Quantity for ${product.name}`}
              />
              <button
                type="button"
                className={
                  addedFeedback
                    ? 'btn btn-accent detail-add-btn'
                    : 'btn btn-primary detail-add-btn'
                }
                onClick={handleAddToCart}
                disabled={!product.inStock}
              >
                {addedFeedback
                  ? 'Added ✓'
                  : `Add to Cart — $${(product.price * quantity).toFixed(0)}`}
              </button>
              <button
                type="button"
                className={saved ? 'btn btn-outline detail-wish-btn active' : 'btn btn-outline detail-wish-btn'}
                onClick={() => toggleWishlist(product.id, product.name)}
                aria-pressed={saved}
                aria-label={
                  saved
                    ? `Remove ${product.name} from wishlist`
                    : `Save ${product.name} to wishlist`
                }
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill={saved ? 'currentColor' : 'none'}
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
                <span>{saved ? 'Saved' : 'Save'}</span>
              </button>
            </div>

            {/* Shipping Note */}
            <div className="detail-note">
              Free Express Shipping on orders over <strong>$150</strong> · 2-Year
              MonoDesk Hardware Warranty.
            </div>

            {/* Technical Specifications Table */}
            <div className="detail-specs">
              <h2 className="specs-heading">Technical Specifications</h2>
              <dl className="specs-table">
                {Object.entries(product.specs).map(([key, value]) => (
                  <div key={key} className="specs-row">
                    <dt className="specs-key">{key}</dt>
                    <dd className="specs-val">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="related-section">
            <div className="section-header">
              <div>
                <span className="eyebrow">Pair It With</span>
                <h2 className="section-title">Related Hardware</h2>
              </div>
              <Link to="/shop" className="section-link">
                View All &rarr;
              </Link>
            </div>
            <div className="related-grid">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}