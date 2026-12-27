import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  useStore,
  FREE_SHIPPING_THRESHOLD,
} from '../context/StoreContext';
import QuantityStepper from '../components/QuantityStepper';
import './CartPage.css';

export default function CartPage() {
  const {
    cart,
    cartCount,
    subtotal,
    shipping,
    total,
    amountToFreeShipping,
    updateCartQuantity,
    removeFromCart,
    clearCart,
  } = useStore();

  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [itemToRemove, setItemToRemove] = useState(null);

  const shippingProgress = Math.min(
    100,
    (subtotal / FREE_SHIPPING_THRESHOLD) * 100
  );

  const handleCloseModal = () => {
    setShowCheckoutModal(false);
    clearCart();
  };

const handleQuantityChange = (item, nextQty) => {
    if (nextQty === 0) {
      setItemToRemove(item);
      return;
    }
    updateCartQuantity(item.key, nextQty);
  };

  const handleConfirmRemove = () => {
    if (itemToRemove) {
      removeFromCart(itemToRemove.key, itemToRemove.name);
      setItemToRemove(null);
    }
  };
  return (
    <section className="cart-page">
      <div className="container">
        <header className="cart-header">
          <div>
            <span className="eyebrow">Your Order</span>
            <h1 className="cart-title">Shopping Cart</h1>
          </div>
          {cart.length > 0 && (
            <button
              type="button"
              className="cart-clear-link"
              onClick={clearCart}
            >
              Clear Cart
            </button>
          )}
        </header>

        {cart.length === 0 ? (
          <div className="cart-empty">
            <span className="sku-badge">EMPTY BAG</span>
            <h2 className="cart-empty-title">Your cart is empty</h2>
            <p className="cart-empty-text">
              Explore our curated keyboards, architectural lighting, and desk
              essentials to build your workspace.
            </p>
            <Link to="/shop" className="btn btn-primary">
              Browse Catalog
            </Link>
          </div>
        ) : (
          <div className="cart-layout">
            {/* Left Column: Line Items */}
            <div className="cart-items">
              {cart.map((item) => (
                <article key={item.key} className="cart-item">
                  <Link
                    to={`/product/${item.productId}`}
                    className="cart-item-media"
                  >
                    <img src={item.image} alt={item.name} />
                  </Link>

                  <div className="cart-item-details">
                    <div className="cart-item-top">
                      <div>
                        <span className="cart-item-sku">{item.sku}</span>
                        <Link
                          to={`/product/${item.productId}`}
                          className="cart-item-title"
                        >
                          {item.name}
                        </Link>
                        <p className="cart-item-variant">
                          Finish: <span>{item.variantName}</span>
                        </p>
                      </div>
                      <span className="cart-item-line-total">
                        ${(item.price * item.quantity).toFixed(0)}
                      </span>
                    </div>

                    <div className="cart-item-bottom">
                     <QuantityStepper
                        value={item.quantity}
                        allowZero
                        onChange={(qty) => handleQuantityChange(item, qty)}
                        ariaLabel={`Quantity for ${item.name}`}
                      />
                      <span className="cart-unit-price">
                        ${item.price.toFixed(0)} each
                      </span>
                      <button
                        type="button"
                        className="cart-remove-btn"
                        onClick={() => removeFromCart(item.key, item.name)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Right Column: Sticky Order Summary */}
            <aside className="order-summary" aria-label="Order summary">
              <h2 className="summary-title">Order Summary</h2>

              {/* Free Shipping Progress */}
              <div className="shipping-meter">
                <p className="shipping-meter-text">
                  {amountToFreeShipping === 0 ? (
                    <>You unlocked <strong>Free Express Shipping</strong>!</>
                  ) : (
                    <>
                      Add <strong>${amountToFreeShipping.toFixed(0)}</strong>{' '}
                      more for Free Express Shipping.
                    </>
                  )}
                </p>
                <div className="shipping-bar-track">
                  <div
                    className={
                      amountToFreeShipping === 0
                        ? 'shipping-bar-fill complete'
                        : 'shipping-bar-fill'
                    }
                    style={{ width: `${shippingProgress}%` }}
                  />
                </div>
              </div>

              <dl className="summary-rows">
                <div className="summary-row">
                  <dt>Subtotal ({cartCount} items)</dt>
                  <dd>${subtotal.toFixed(0)}</dd>
                </div>
                <div className="summary-row">
                  <dt>Estimated Shipping</dt>
                  <dd>{shipping === 0 ? 'Free' : `$${shipping.toFixed(0)}`}</dd>
                </div>
                <div className="summary-row summary-total">
                  <dt>Estimated Total</dt>
                  <dd>${total.toFixed(0)}</dd>
                </div>
              </dl>

              <button
                type="button"
                className="btn btn-primary summary-checkout-btn"
                onClick={() => setShowCheckoutModal(true)}
              >
                Proceed to Checkout
              </button>

              <Link to="/shop" className="btn btn-outline summary-continue-btn">
                Continue Shopping
              </Link>

              <p className="summary-demo-note">
                Portfolio demo store — no real payment is charged.
              </p>
            </aside>
          </div>
        )}
      </div>

      {/* Demo Checkout Confirmation Modal */}
      {showCheckoutModal && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="demo-checkout-title"
          onClick={handleCloseModal}
        >
          <div
            className="modal-card"
            onClick={(event) => event.stopPropagation()}
          >
            <span className="sku-badge modal-badge">DEMO ORDER</span>
            <h2 id="demo-checkout-title" className="modal-title">
              Checkout Simulation Complete
            </h2>
            <p className="modal-text">
              This is a frontend portfolio showcase, so no payment was processed
              and no real order was submitted.
            </p>
            <div className="modal-summary">
              <span>Items simulated</span>
              <strong>{cartCount}</strong>
              <span>Order total</span>
              <strong>${total.toFixed(0)}</strong>
            </div>
            <button
              type="button"
              className="btn btn-primary modal-close-btn"
              onClick={handleCloseModal}
            >
              Done &amp; Clear Demo Cart
            </button>
          </div>
        </div>
      )}
      {/* Remove Item Confirmation Modal */}
      {itemToRemove && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="remove-item-title"
          onClick={() => setItemToRemove(null)}
        >
          <div
            className="modal-card"
            onClick={(event) => event.stopPropagation()}
          >
            <span className="sku-badge modal-badge">REMOVE ITEM</span>
            <h2 id="remove-item-title" className="modal-title">
              Remove from cart?
            </h2>
            <p className="modal-text">
              Are you sure you want to remove{' '}
              <strong>{itemToRemove.name}</strong> ({itemToRemove.variantName})
              from your cart?
            </p>
            <div className="modal-actions">
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setItemToRemove(null)}
              >
                Keep Item
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={handleConfirmRemove}
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}