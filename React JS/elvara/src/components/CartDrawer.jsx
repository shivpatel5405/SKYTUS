import { X, Plus, Minus, ShoppingBag } from 'lucide-react';
import { formatINR } from '../data/products';

function CartDrawer({
  isOpen,
  onClose,
  bagItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearBag,
}) {
  if (!isOpen) return null;

  const subtotal = bagItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const totalCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <div className="backdrop-overlay" onClick={onClose} aria-hidden="true" />
      <aside
        className="drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
      >
        <div className="drawer-header">
          <div>
            <h2 className="drawer-title">
              Shopping Bag
              <span className="drawer-count">({totalCount})</span>
            </h2>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close shopping bag"
          >
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        <div className="drawer-body">
          {bagItems.length === 0 ? (
            <div className="drawer-empty">
              <ShoppingBag size={28} strokeWidth={1.25} aria-hidden="true" />
              <p className="font-display" style={{ fontSize: '1.25rem', color: 'var(--color-charcoal)', marginTop: '0.5rem' }}>
                Your bag is empty
              </p>
              <p style={{ fontSize: 'var(--text-sm)', maxWidth: '28ch' }}>
                Explore our seasonal edit to add timeless essentials to your bag.
              </p>
              <button
                type="button"
                className="btn btn-outline"
                style={{ marginTop: '1rem' }}
                onClick={onClose}
              >
                Continue Browsing
              </button>
            </div>
          ) : (
            bagItems.map((item) => (
              <div key={item.id} className="drawer-item">
                <img
                  src={item.image}
                  alt={item.alt || item.name}
                  className="drawer-item-image"
                />
                <div className="drawer-item-details">
                  <div className="drawer-item-top">
                    <div>
                      <div className="drawer-item-cat">{item.category}</div>
                      <div className="drawer-item-name">{item.name}</div>
                    </div>
                    <div className="drawer-item-price">
                      {formatINR(item.price * item.quantity)}
                    </div>
                  </div>

                  <div className="drawer-item-actions">
                    <div className="qty-control" aria-label={`Quantity for ${item.name}`}>
                      <button
                        type="button"
                        className="qty-btn"
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        aria-label={`Decrease quantity of ${item.name}`}
                      >
                        <Minus size={12} strokeWidth={1.5} />
                      </button>
                      <span className="qty-value">{item.quantity}</span>
                      <button
                        type="button"
                        className="qty-btn"
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        aria-label={`Increase quantity of ${item.name}`}
                      >
                        <Plus size={12} strokeWidth={1.5} />
                      </button>
                    </div>

                    <button
                      type="button"
                      className="remove-btn"
                      onClick={() => onRemoveItem(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {bagItems.length > 0 && (
          <div className="drawer-footer">
            <div className="drawer-summary-row">
              <span>Shipping</span>
              <span>Complimentary</span>
            </div>
            <div className="drawer-summary-row is-total">
              <span>Estimated Total</span>
              <span>{formatINR(subtotal)}</span>
            </div>
            <button
              type="button"
              className="btn btn-primary"
              style={{ width: '100%' }}
              onClick={onClearBag}
            >
              Clear Bag (Preview Only)
            </button>
            <p className="drawer-note">
              Frontend demonstration — no checkout or payment is processed.
            </p>
          </div>
        )}
      </aside>
    </>
  );
}

export default CartDrawer;
