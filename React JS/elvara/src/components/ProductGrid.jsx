import { X } from 'lucide-react';
import ProductCard from './ProductCard';
import { FILTER_CATEGORIES } from '../data/products';

function ProductGrid({
  products,
  activeCategory,
  onSelectCategory,
  searchQuery,
  onClearSearch,
  onResetFilters,
  isWishlisted,
  onToggleWishlist,
  onAddToBag,
}) {
  return (
    <section
      id="collection"
      className="section collection-section"
      aria-labelledby="collection-heading"
    >
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">The Collection</span>
          <h2 id="collection-heading" className="section-heading">
            Discover Our Collection
          </h2>
          <p className="section-description">
            Timeless pieces. Thoughtfully selected.
          </p>
        </div>

        <div className="collection-controls">
          <div
            className="filter-tabs"
            role="tablist"
            aria-label="Filter collection by category"
          >
            {FILTER_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`filter-tab${activeCategory === category ? ' is-active' : ''}`}
                onClick={() => onSelectCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {searchQuery && (
            <div className="active-search-bar" role="status">
              <span>
                Showing results for <strong>“{searchQuery}”</strong> ({products.length})
              </span>
              <button
                type="button"
                className="active-search-clear"
                onClick={onClearSearch}
                aria-label="Clear search filter"
              >
                <X size={14} strokeWidth={1.5} />
              </button>
            </div>
          )}
        </div>

        {products.length > 0 ? (
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={isWishlisted(product.id)}
                onToggleWishlist={onToggleWishlist}
                onAddToBag={onAddToBag}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h3 className="empty-state-title">No pieces found</h3>
            <p className="empty-state-text">
              We couldn’t find any garments matching your current filter or search.
            </p>
            <button
              type="button"
              className="btn btn-outline"
              onClick={onResetFilters}
            >
              View Full Collection
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default ProductGrid;
