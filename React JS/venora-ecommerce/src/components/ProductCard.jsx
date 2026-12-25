import { useState } from 'react';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import './ProductCard.css';

function ProductCard({ product, isWishlisted, onToggleWishlist, onAddToBag }) {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="product-card">
      <div className="product-media">
        {!imgError ? (
          <img
            src={product.image}
            alt={product.name}
            className="product-image"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="product-fallback" aria-hidden="true">
            <span>VÉNORA</span>
          </div>
        )}

        {product.badge && (
          <span
            className={`product-badge ${
              product.badge === 'BESTSELLER' ? 'badge-bestseller' : 'badge-new'
            }`}
          >
            {product.badge}
          </span>
        )}

        <button
          type="button"
          className={`wishlist-btn ${isWishlisted ? 'is-wishlisted' : ''}`}
          aria-label={
            isWishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          aria-pressed={isWishlisted}
          onClick={() => onToggleWishlist && onToggleWishlist(product.id)}
        >
          <Heart
            size={17}
            strokeWidth={1.5}
            fill={isWishlisted ? 'currentColor' : 'none'}
          />
        </button>
      </div>

      <div className="product-body">
        <div className="product-meta">
          <span className="product-category">{product.category}</span>
          <span className="product-rating" aria-label={`Rated ${product.rating} out of 5`}>
            <Star size={12} strokeWidth={1.5} fill="currentColor" />
            <span>{product.rating.toFixed(1)}</span>
          </span>
        </div>

        <h3 className="product-name">{product.name}</h3>

        <div className="product-pricing">
          <span className="product-price">${product.price.toLocaleString()}</span>
          {product.originalPrice && (
            <span className="product-original-price">
              ${product.originalPrice.toLocaleString()}
            </span>
          )}
        </div>

        <button
          type="button"
          className="btn btn-outline add-to-bag-btn"
          onClick={() => onAddToBag && onAddToBag(product)}
        >
          <ShoppingBag size={15} strokeWidth={1.5} />
          <span>Add to Bag</span>
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
