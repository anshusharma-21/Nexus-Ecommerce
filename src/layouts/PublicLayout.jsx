import React, { useState } from 'react';
import { Outlet, Link } from 'react-router-dom';
import { useCart } from '../components/CartContext';

export default function PublicLayout() {
  const { cart, dispatch } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div>
      <header className="navbar">
        <Link to="/" className="logo">Nexus Store</Link>
        <div className="nav-links">
          <Link to="/" className="nav-link">Home</Link>
          <button onClick={() => setIsCartOpen(true)} className="cart-btn">
            🛒 {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
          </button>
          <Link to="/login" className="nav-link">Login</Link>
        </div>
      </header>

      {/* Cart Drawer */}
      {isCartOpen && (
        <div className="drawer-overlay">
          <div className="drawer">
            <div className="drawer-header">
              <h3>Shopping Cart</h3>
              <button onClick={() => setIsCartOpen(false)} className="close-btn">✕</button>
            </div>

            <div className="drawer-items">
              {cart.length === 0 ? (
                <p>Your cart is empty.</p>
              ) : (
                cart.map(item => (
                  <div key={item.id} className="cart-item">
                    <div>
                      <div className="item-title">{item.name}</div>
                      <div className="item-price">₹{item.price} x {item.quantity}</div>
                    </div>
                    <div className="qty-controls">
                      <button className="qty-btn" onClick={() => dispatch({ type: 'UPDATE_QUANTITY', payload: { id: item.id, quantity: Math.max(1, item.quantity - 1) } })}>-</button>
                      <span>{item.quantity}</span>
                      <button className="qty-btn" onClick={() => dispatch({ type: 'UPDATE_QUANTITY', payload: { id: item.id, quantity: item.quantity + 1 } })}>+</button>
                      <button className="btn-delete" onClick={() => dispatch({ type: 'REMOVE_FROM_CART', payload: item.id })}>🗑️</button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="drawer-footer">
                <div className="total-row">
                  <span>Total:</span>
                  <span>₹{totalPrice}</span>
                </div>
                <button className="btn-checkout">Checkout</button>
              </div>
            )}
          </div>
        </div>
      )}

      <main className="main-container">
        <Outlet />
      </main>

      <footer className="footer">
        © 2026 Nexus E-Commerce. All rights reserved.
      </footer>
    </div>
  );
}