import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CATEGORIES, PRODUCTS } from '../data/products';
import ProductCard from '../components/ProductCard';
import './ShopPage.css';

const PRICE_RANGES = [
  { id: 'all', label: 'All Prices' },
  { id: 'under-75', label: 'Under $75' },
  { id: '75-150', label: '$75 – $150' },
  { id: 'over-150', label: '$150+' },
];

const SORT_OPTIONS = [
  { id: 'featured', label: 'Featured' },
  { id: 'price-asc', label: 'Price: Low to High' },
  { id: 'price-desc', label: 'Price: High to Low' },
  { id: 'newest', label: 'Newest Arrivals' },
];

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = (searchParams.get('category') || 'all').toLowerCase();

  const [searchQuery, setSearchQuery] = useState('');
  const [priceRange, setPriceRange] = useState('all');
  const [sortBy, setSortBy] = useState('featured');

  const handleCategoryChange = (slug) => {
    const nextParams = new URLSearchParams(searchParams);
    if (slug === 'all') {
      nextParams.delete('category');
    } else {
      nextParams.set('category', slug);
    }
    setSearchParams(nextParams);
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setPriceRange('all');
    setSortBy('featured');
    handleCategoryChange('all');
  };

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = PRODUCTS.filter((product) => {
      // Category filter
      const matchesCategory =
        activeCategory === 'all' || product.categorySlug === activeCategory;

      // Search filter (name, SKU, category, short description)
      const matchesSearch =
        query === '' ||
        product.name.toLowerCase().includes(query) ||
        product.sku.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.shortDescription.toLowerCase().includes(query);

      // Price filter
      let matchesPrice = true;
      if (priceRange === 'under-75') {
        matchesPrice = product.price < 75;
      } else if (priceRange === '75-150') {
        matchesPrice = product.price >= 75 && product.price <= 150;
      } else if (priceRange === 'over-150') {
        matchesPrice = product.price > 150;
      }

      return matchesCategory && matchesSearch && matchesPrice;
    });

    // Sort pipeline
    const sorted = [...filtered];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'newest') {
      sorted.sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival));
    }

    return sorted;
  }, [activeCategory, searchQuery, priceRange, sortBy]);

  const hasActiveFilters =
    activeCategory !== 'all' ||
    searchQuery.trim() !== '' ||
    priceRange !== 'all' ||
    sortBy !== 'featured';

  return (
    <section className="shop-page">
      <div className="container">
        {/* Page Header */}
        <header className="shop-header">
          <div>
            <span className="eyebrow">Catalog · 12 Essentials</span>
            <h1 className="shop-title">Shop MonoDesk</h1>
            <p className="shop-subtitle">
              Precision keyboards, glare-free lighting, compact audio, and
              tactile accessories engineered for calm workspaces.
            </p>
          </div>
          <p className="shop-count" aria-live="polite">
            Showing <strong>{filteredProducts.length}</strong> of{' '}
            {PRODUCTS.length} products
          </p>
        </header>

        {/* Controls Bar: Search + Price + Sort */}
        <div className="shop-toolbar">
          <div className="search-wrap">
            <svg
              className="search-icon"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="search"
              className="shop-search-input"
              placeholder="Search by name, SKU (e.g. MD-01)..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              aria-label="Search products"
            />
          </div>

          <div className="shop-selects">
            <select
              className="shop-select"
              value={priceRange}
              onChange={(event) => setPriceRange(event.target.value)}
              aria-label="Filter by price range"
            >
              {PRICE_RANGES.map((range) => (
                <option key={range.id} value={range.id}>
                  {range.label}
                </option>
              ))}
            </select>

            <select
              className="shop-select"
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              aria-label="Sort products"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.id} value={option.id}>
                  Sort: {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="shop-categories" role="tablist" aria-label="Product categories">
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            className={
              activeCategory === 'all' ? 'cat-pill active' : 'cat-pill'
            }
            onClick={() => handleCategoryChange('all')}
          >
            All ({PRODUCTS.length})
          </button>

          {CATEGORIES.map((cat) => {
            const count = PRODUCTS.filter(
              (p) => p.categorySlug === cat.slug
            ).length;
            const isActive = activeCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={isActive ? 'cat-pill active' : 'cat-pill'}
                onClick={() => handleCategoryChange(cat.slug)}
              >
                {cat.label} ({count})
              </button>
            );
          })}

          {hasActiveFilters && (
            <button
              type="button"
              className="cat-clear-btn"
              onClick={handleClearFilters}
            >
              Clear Filters
            </button>
          )}
        </div>

        {/* Product Grid or Empty State */}
        {filteredProducts.length > 0 ? (
          <div className="shop-grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="shop-empty">
            <span className="sku-badge">NO MATCHES</span>
            <h2 className="shop-empty-title">No products found</h2>
            <p className="shop-empty-text">
              Try adjusting your search keyword, category, or price range to
              explore the catalog.
            </p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleClearFilters}
            >
              Reset All Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}