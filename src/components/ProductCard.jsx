import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import './ProductCard.css';

export default function ProductCard({
  product,
  onAddToCart,
  onToggleWishlist,
  isWishlisted: isWishlistedProp,
}) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const defaultVariant = product.variants[0]?.name || 'Standard';
  const saved =
    isWishlistedProp !== undefined ? isWishlistedProp : isWishlisted(product.id);

  const handleQuickAdd = (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (onAddToCart) {
      onAddToCart(product, defaultVariant, 1);
    } else {
      addToCart(product, defaultVariant, 1);
    }
  };

  const handleWishlist = (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (onToggleWishlist) {
      onToggleWishlist(product.id);
    } else {
      toggleWishlist(product.id, product.name);
    }
  };

  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className="product-card-media">
        <div className="product-card-badges">
          <span className="sku-badge card-sku">{product.sku}</span>
          {product.isNewArrival && <span className="badge-new">NEW</span>}
        </div>

        <button
          type="button"
          className={saved ? 'card-wish-btn active' : 'card-wish-btn'}
          onClick={handleWishlist}
          aria-label={
            saved
              ? `Remove ${product.name} from wishlist`
              : `Save ${product.name} to wishlist`
          }
          aria-pressed={saved}
        >
          <svg
            width="16"
            height="16"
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
        </button>

        <img
          src={product.images[0]}
          alt={product.name}
          className="product-card-img"
          loading="lazy"
        />
      </Link>

      <div className="product-card-body">
        <div className="product-card-meta">
          <span className="product-card-cat">{product.category}</span>
          <div className="product-card-swatches" aria-label="Available finishes">
            {product.variants.map((variant) => (
              <span
                key={variant.name}
                className="swatch-dot"
                style={{ backgroundColor: variant.hex }}
                title={variant.name}
              />
            ))}
          </div>
        </div>

        <Link to={`/product/${product.id}`} className="product-card-title-link">
          <h3 className="product-card-title">{product.name}</h3>
        </Link>

        <p className="product-card-desc">{product.shortDescription}</p>

        <div className="product-card-footer">
          <span className="product-card-price">
            ${product.price.toFixed(0)}
          </span>
          <button
            type="button"
            className="btn btn-primary card-add-btn"
            onClick={handleQuickAdd}
          >
            + Add
          </button>
        </div>
      </div>
    </article>
  );
}