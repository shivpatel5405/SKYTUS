import { Search, X } from 'lucide-react';
import ProductCard from './ProductCard';
import './ProductList.css';

const FILTER_CATEGORIES = ['All', 'Women', 'Men', 'Accessories', 'Footwear'];

function ProductList({
  products,
  selectedCategory = 'All',
  onSelectCategory,
  searchQuery = '',
  onSearchChange,
  onResetFilters,
  wishlistIds = [],
  onToggleWishlist,
  onAddToBag,
}) {
  const hasActiveFilters = selectedCategory !== 'All' || searchQuery.trim() !== '';

  return (
    <section className="section products-section" id="products">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">New Arrivals</span>
          <h2>The Latest Edit</h2>
          <p>A considered collection of timeless pieces, made for modern living.</p>
        </div>

        {/* Category Filter Pills & Search Controls */}
        <div className="products-controls">
          <div className="filter-pills" role="tablist" aria-label="Filter products by category">
            {FILTER_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                className={`filter-pill ${selectedCategory === category ? 'is-active' : ''}`}
                onClick={() => onSelectCategory && onSelectCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="products-search-box">
            <Search size={16} strokeWidth={1.5} className="products-search-icon" />
            <input
              type="search"
              className="products-search-input"
              placeholder="Search by piece name..."
              aria-label="Search products by name"
              value={searchQuery}
              onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
            />
            {searchQuery && (
              <button
                type="button"
                className="products-search-clear"
                aria-label="Clear search query"
                onClick={() => onSearchChange && onSearchChange('')}
              >
                <X size={15} strokeWidth={1.5} />
              </button>
            )}
          </div>
        </div>

        {/* Product Grid or Friendly Empty State */}
        {products.length > 0 ? (
          <div className="products-grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlistIds.includes(product.id)}
                onToggleWishlist={onToggleWishlist}
                onAddToBag={onAddToBag}
              />
            ))}
          </div>
        ) : (
          <div className="products-empty">
            <p className="products-empty-title">No pieces found</p>
            <p className="products-empty-text">
              We could not find any items matching
              {searchQuery.trim() ? ` "${searchQuery.trim()}"` : ' your selection'}
              {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}.
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                className="btn btn-outline"
                onClick={onResetFilters}
              >
                View All Pieces
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

export default ProductList;
