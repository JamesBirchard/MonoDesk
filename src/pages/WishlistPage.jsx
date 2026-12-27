import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import './WishlistPage.css';

export default function WishlistPage() {
  const { wishlist, toggleWishlist, addToCart, clearWishlist } = useStore();

  // Filter against live catalog so stale IDs in localStorage never break the grid
  const savedProducts = useMemo(
    () => PRODUCTS.filter((product) => wishlist.includes(product.id)),
    [wishlist]
  );

  const handleMoveToCart = (product) => {
    const defaultVariant = product.variants?.[0]?.name || 'Standard';
    addToCart(product, defaultVariant, 1);
    toggleWishlist(product.id);
  };

  return (
    <section className="wishlist-page">
      <div className="container">
        <header className="wishlist-header">
          <div>
            <span className="eyebrow">Saved Items</span>
            <h1 className="wishlist-title">Your Wishlist</h1>
            <p className="wishlist-subtitle">
              Keep track of desk hardware you want to compare or add to your
              setup later.
            </p>
          </div>
          {savedProducts.length > 0 && (
            <button
              type="button"
              className="wishlist-clear-link"
              onClick={clearWishlist}
            >
              Clear Wishlist ({savedProducts.length})
            </button>
          )}
        </header>

        {savedProducts.length === 0 ? (
          <div className="wishlist-empty">
            <span className="sku-badge">NO SAVED ITEMS</span>
            <h2 className="wishlist-empty-title">Your wishlist is empty</h2>
            <p className="wishlist-empty-text">
              Tap the heart icon on any product card or detail page to save
              favorites here across sessions.
            </p>
            <Link to="/shop" className="btn btn-primary">
              Explore Shop
            </Link>
          </div>
        ) : (
          <div className="wishlist-grid">
            {savedProducts.map((product) => (
              <article key={product.id} className="wish-card">
                <Link
                  to={`/product/${product.id}`}
                  className="wish-card-media"
                >
                  <span className="sku-badge wish-sku">{product.sku}</span>
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="wish-card-img"
                    loading="lazy"
                  />
                </Link>

                <div className="wish-card-body">
                  <div className="wish-card-meta">
                    <span className="wish-card-cat">{product.category}</span>
                    <span className="wish-card-price">
                      ${product.price.toFixed(0)}
                    </span>
                  </div>

                  <Link
                    to={`/product/${product.id}`}
                    className="wish-card-title"
                  >
                    {product.name}
                  </Link>

                  <p className="wish-card-desc">{product.shortDescription}</p>

                  <div className="wish-card-actions">
                    <button
                      type="button"
                      className="btn btn-primary wish-move-btn"
                      onClick={() => handleMoveToCart(product)}
                    >
                      Move to Cart
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline wish-remove-btn"
                      onClick={() => toggleWishlist(product.id, product.name)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}