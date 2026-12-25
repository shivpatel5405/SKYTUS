import { X, Plus, Minus, Trash2, ShoppingBag as BagIcon } from 'lucide-react';
import './ShoppingBag.css';

function ShoppingBag({
  isOpen,
  items = [],
  onClose,
  onUpdateQuantity,
  onRemoveItem,
}) {
  if (!isOpen) return null;

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div
      className="bag-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      onClick={onClose}
    >
      <aside className="bag-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="bag-header">
          <div>
            <h2 className="bag-title">Shopping Bag</h2>
            <p className="bag-count-label">
              {totalItems} {totalItems === 1 ? 'item' : 'items'}
            </p>
          </div>
          <button
            type="button"
            className="icon-btn"
            aria-label="Close shopping bag"
            onClick={onClose}
          >
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        <div className="bag-body">
          {items.length === 0 ? (
            <div className="bag-empty">
              <BagIcon size={36} strokeWidth={1.25} className="bag-empty-icon" />
              <p className="bag-empty-title">Your bag is currently empty</p>
              <p className="bag-empty-text">
                Explore our latest edit and add timeless pieces to your bag.
              </p>
              <button
                type="button"
                className="btn btn-outline"
                onClick={onClose}
              >
                Continue Exploring
              </button>
            </div>
          ) : (
            <ul className="bag-list">
              {items.map((item) => (
                <li key={item.id} className="bag-item">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="bag-item-image"
                  />
                  <div className="bag-item-details">
                    <div className="bag-item-top">
                      <div>
                        <span className="bag-item-category">{item.category}</span>
                        <h3 className="bag-item-name">{item.name}</h3>
                      </div>
                      <button
                        type="button"
                        className="bag-remove-btn"
                        aria-label={`Remove ${item.name} from bag`}
                        onClick={() => onRemoveItem(item.id)}
                      >
                        <Trash2 size={15} strokeWidth={1.5} />
                      </button>
                    </div>

                    <div className="bag-item-bottom">
                      <div className="bag-qty-controls">
                        <button
                          type="button"
                          className="qty-btn"
                          aria-label={`Decrease quantity of ${item.name}`}
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        >
                          <Minus size={13} strokeWidth={1.5} />
                        </button>
                        <span className="qty-value">{item.quantity}</span>
                        <button
                          type="button"
                          className="qty-btn"
                          aria-label={`Increase quantity of ${item.name}`}
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus size={13} strokeWidth={1.5} />
                        </button>
                      </div>

                      <span className="bag-item-price">
                        ${(item.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="bag-footer">
            <div className="bag-subtotal-row">
              <span>Estimated Total</span>
              <span className="bag-subtotal-amount">
                ${totalPrice.toLocaleString()}
              </span>
            </div>
            <p className="bag-note">
              Complimentary shipping on all VÉNORA orders. Frontend preview only.
            </p>
            <button
              type="button"
              className="btn btn-primary bag-continue-btn"
              onClick={onClose}
            >
              Continue Shopping
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

export default ShoppingBag;
