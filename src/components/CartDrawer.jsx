import React from 'react';
import { FaTimes } from 'react-icons/fa';

export default function CartDrawer({ cart, isOpen, onClose, onIncrease, onDecrease }) {
  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  return (
    <>
      {isOpen && <div className="cart-overlay" onClick={onClose} />}

      <div className={`cart-drawer ${isOpen ? 'cart-drawer-open' : ''}`}>
        {/* Header */}
        <div className="cart-drawer-header">
          <h3>Your Cart</h3>
          <button className="cart-close-btn" onClick={onClose}><FaTimes /></button>
        </div>

        {/* Items */}
        <div className="cart-items">
          {cart.length === 0 ? (
            <p className="cart-empty">Your cart is empty.</p>
          ) : (
            cart.map(item => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.title} className="cart-item-img" />
                <div className="cart-item-info">
                  <p className="cart-item-title">{item.title}</p>
                  <p className="cart-item-unit-price">${item.price.toFixed(2)} each</p>
                  <div className="cart-qty-controls">
                    <button onClick={() => onDecrease(item.id)}>−</button>
                    <span>{item.qty}</span>
                    <button onClick={() => onIncrease(item.id)}>+</button>
                  </div>
                </div>
                <p className="cart-item-line-price">${(item.price * item.qty).toFixed(2)}</p>
              </div>
            ))
          )}
        </div>

        {/* Order Summary */}
        {cart.length > 0 && (
          <div className="cart-summary">
            <h4>Order Summary</h4>
            <div className="cart-summary-rows">
              {cart.map(item => (
                <div className="cart-summary-row" key={item.id}>
                  <span>{item.title} × {item.qty}</span>
                  <span>${(item.price * item.qty).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="cart-summary-divider" />
            <div className="cart-summary-row">
              <span>Subtotal</span><span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="cart-summary-row muted">
              <span>Tax (8%)</span><span>${tax.toFixed(2)}</span>
            </div>
            <div className="cart-summary-row cart-total-row">
              <span>Total</span><span>${total.toFixed(2)}</span>
            </div>
            <button className="cart-checkout-btn">Proceed to Checkout</button>
          </div>
        )}
      </div>
    </>
  );
}
