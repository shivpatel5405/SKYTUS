import { X, Heart, ShoppingBag } from 'lucide-react';
import { formatINR } from '../data/products';

function WishlistDrawer({
  isOpen,
  onClose,
  wishlistProducts,
  onRemoveFromWishlist,
  onMoveToBag,
}) {
  if (!isOpen) return null;

  return (
    <>
      <div className="backdrop-overlay" onClick={onClose} aria-hidden="true" />
      <aside
        className="drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Wishlist"
      >
        <div className="drawer-header">
          <div>
            <h2 className="drawer-title">
              Wishlist
              <span className="drawer-count">({wishlistProducts.length})</span>
            </h2>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close wishlist"
          >
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        <div className="drawer-body">
          {wishlistProducts.length === 0 ? (
            <div className="drawer-empty">
              <Heart size={28} strokeWidth={1.25} aria-hidden="true" />
              <p
                className="font-display"
                style={{
                  fontSize: '1.25rem',
                  color: 'var(--color-charcoal)',
                  marginTop: '0.5rem',
                }}
              >
                Your wishlist is empty
              </p>
              <p style={{ fontSize: 'var(--text-sm)', maxWidth: '28ch' }}>
                Save your favorite ÉLVARA pieces to revisit them anytime.
              </p>
              <button
                type="button"
                className="btn btn-outline"
                style={{ marginTop: '1rem' }}
                onClick={onClose}
              >
                Discover Collection
              </button>
            </div>
          ) : (
            wishlistProducts.map((product) => (
              <div key={product.id} className="drawer-item">
                <img
                  src={product.image}
                  alt={product.alt || product.name}
                  className="drawer-item-image"
                />
                <div className="drawer-item-details">
                  <div className="drawer-item-top">
                    <div>
                      <div className="drawer-item-cat">{product.category}</div>
                      <div className="drawer-item-name">{product.name}</div>
                    </div>
                    <div className="drawer-item-price">
                      {formatINR(product.price)}
                    </div>
                  </div>

                  <div className="drawer-item-actions">
                    <button
                      type="button"
                      className="btn btn-primary"
                      style={{ padding: '0.55rem 1rem', fontSize: '0.625rem' }}
                      onClick={() => onMoveToBag(product)}
                    >
                      <ShoppingBag size={12} strokeWidth={1.5} aria-hidden="true" />
                      Add to Bag
                    </button>
                    <button
                      type="button"
                      className="remove-btn"
                      onClick={() => onRemoveFromWishlist(product.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </aside>
    </>
  );
}

export default WishlistDrawer;
