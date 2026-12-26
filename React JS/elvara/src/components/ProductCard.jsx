import { Heart, ShoppingBag } from 'lucide-react';
import { formatINR } from '../data/products';

function ProductCard({ product, isWishlisted, onToggleWishlist, onAddToBag }) {
  const { id, name, category, price, originalPrice, badge, image, alt } = product;

  return (
    <article className="product-card">
      <div className="product-media">
        {badge && <span className="product-badge">{badge}</span>}

        <button
          type="button"
          className={`product-wishlist-btn${isWishlisted ? ' is-wishlisted' : ''}`}
          onClick={() => onToggleWishlist(id)}
          aria-label={
            isWishlisted ? `Remove ${name} from wishlist` : `Add ${name} to wishlist`
          }
          aria-pressed={isWishlisted}
        >
          <Heart
            size={16}
            strokeWidth={1.5}
            fill={isWishlisted ? 'currentColor' : 'none'}
          />
        </button>

        <img src={image} alt={alt || name} className="product-image" loading="lazy" />

        <button
          type="button"
          className="product-quick-add"
          onClick={() => onAddToBag(product)}
          aria-label={`Add ${name} to shopping bag`}
        >
          <ShoppingBag size={13} strokeWidth={1.5} aria-hidden="true" />
          Add to Bag
        </button>
      </div>

      <div className="product-info">
        <span className="product-category">{category}</span>
        <h3 className="product-name">{name}</h3>
        <div className="product-pricing">
          <span className="product-price">{formatINR(price)}</span>
          {originalPrice && (
            <span className="product-original-price">
              <span className="sr-only">Original price </span>
              {formatINR(originalPrice)}
            </span>
          )}
        </div>
      </div>

      <button
        type="button"
        className="product-mobile-add"
        onClick={() => onAddToBag(product)}
      >
        <ShoppingBag size={13} strokeWidth={1.5} aria-hidden="true" />
        Add to Bag
      </button>
    </article>
  );
}

export default ProductCard;
