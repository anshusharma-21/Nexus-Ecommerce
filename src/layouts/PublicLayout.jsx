import React, { useState } from 'react';
import { Outlet, Link } from 'react-router-dom';
import { useCart } from '../components/CartContext';

export default function PublicLayout({ search, setSearch, likedProducts = [], setLikedProducts, allProducts = [] }) {
  const { cart, dispatch } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  const validWishlistIds = Array.isArray(likedProducts) ? likedProducts : [];
  const wishlistCount = validWishlistIds.length;

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const wishlistItems = (allProducts || []).filter(p => 
    validWishlistIds.some(id => String(id) === String(p.id))
  );

  const toggleLike = (id) => {
    let updated;
    if (validWishlistIds.some(item => String(item) === String(id))) {
      updated = validWishlistIds.filter(item => String(item) !== String(id));
    } else {
      updated = [...validWishlistIds, id];
    }
    setLikedProducts(updated);
    localStorage.setItem('userWishlist', JSON.stringify(updated));
  };

  return (
    <div>
      <header className="navbar">
        <div className="nav-container">
          <Link to="/" className="brand-logo">
            <span className="logo-badge">🌿</span> Urban Cart
          </Link>

          <div className="nav-right-group">
            <div className="search-wrapper">
              <span className="search-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
              </span>
              <input 
                type="text" 
                placeholder='Search for "watches", "dresses", "headphones"...' 
                value={search || ''} 
                onChange={(e) => setSearch(e.target.value)}
                className="search-input-field"
              />
            </div>

            <div className="nav-right-links">
              <Link to="/" className="icon-nav-btn" title="Home">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                  <polyline points="9 22 9 12 15 12 15 22"></polyline>
                </svg>
              </Link>

              <Link to="/login" className="icon-nav-btn" title="Admin Portal">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
              </Link>

             
              <button onClick={() => setIsWishlistOpen(true)} className="icon-nav-btn" title="Saved Wishlist">
                <svg width="22" height="22" viewBox="0 0 24 24" fill={wishlistCount > 0 ? "#ef4444" : "none"} stroke={wishlistCount > 0 ? "#ef4444" : "currentColor"} strokeWidth="2.2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
                {wishlistCount > 0 && (
                  <span className="nav-badge heart">{wishlistCount}</span>
                )}
              </button>

              <button onClick={() => setIsCartOpen(true)} className="icon-nav-btn" title="Shopping Cart">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="9" cy="21" r="1"></circle>
                  <circle cx="20" cy="21" r="1"></circle>
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                </svg>
                {totalCartItems > 0 && <span className="nav-badge cart">{totalCartItems}</span>}
              </button>
            </div>
          </div>
        </div>
      </header>

      {isWishlistOpen && (
        <div className="cart-drawer-overlay" onClick={() => setIsWishlistOpen(false)}>
          <div className="cart-drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #eee', paddingBottom: '14px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#1b241e' }}>❤️ Your Wishlist ({wishlistItems.length})</h3>
              <button onClick={() => setIsWishlistOpen(false)} style={{ border: 'none', background: 'none', cursor: 'pointer', fontWeight: 'bold', fontSize: '18px' }}>✕</button>
            </div>

            <div style={{ flex: 1, overflowY: 'auto', margin: '20px 0' }}>
              {wishlistItems.length === 0 ? (
                <p style={{ textAlign: 'center', color: '#888', marginTop: '40px' }}>Your Wishlist is empty. Click ❤️ on products to save them here!</p>
              ) : (
                wishlistItems.map(item => (
                  <div key={item.id} style={{ display: 'flex', gap: '12px', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #f5f3ec' }}>
                    <img src={item.image} alt={item.name} style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '8px' }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '13px', fontWeight: 'bold', color: '#1b241e' }}>{item.name}</div>
                      <div style={{ fontSize: '13px', color: '#1b3b2b', fontWeight: 'bold' }}>₹{item.price}</div>
                    </div>
                    <button 
                      onClick={() => dispatch({ type: 'ADD_TO_CART', payload: item })} 
                      style={{ background: '#1b3b2b', color: '#fff', border: 'none', padding: '6px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: 'bold', cursor: 'pointer' }}>
                      + Cart
                    </button>
                    <button onClick={() => toggleLike(item.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '16px' }}>🗑️</button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {isCartOpen && (
        <div className="cart-drawer-overlay" onClick={() => setIsCartOpen(false)}>
          <div className="cart-drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #eee', paddingBottom: '14px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 'bold' }}>Shopping Cart</h3>
              <button onClick={() => setIsCartOpen(false)} style={{ border: 'none', background: 'none', cursor: 'pointer', fontWeight: 'bold', fontSize: '18px' }}>✕</button>
            </div>

            <div style={{ flex: 1, overflowY: 'auto', margin: '20px 0' }}>
              {cart.length === 0 ? (
                <p style={{ textAlign: 'center', color: '#888', marginTop: '40px' }}>Your cart is empty.</p>
              ) : (
                cart.map(item => (
                  <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #f5f3ec' }}>
                    <div>
                      <div style={{ fontSize: '14px', fontWeight: 'bold', color: '#1b241e' }}>{item.name}</div>
                      <div style={{ fontSize: '12px', color: '#1b3b2b', fontWeight: 'bold', marginTop: '4px' }}>₹{item.price} x {item.quantity}</div>
                    </div>
                    <button onClick={() => dispatch({ type: 'REMOVE_FROM_CART', payload: item.id })} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>🗑️</button>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div style={{ borderTop: '1px solid #eee', paddingTop: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '16px', marginBottom: '16px' }}>
                  <span>Total Amount:</span>
                  <span>₹{totalPrice}</span>
                </div>
                <button className="btn-forest-primary" style={{ width: '100%', padding: '14px' }}>Proceed to Checkout</button>
              </div>
            )}
          </div>
        </div>
      )}

      <main>
        <Outlet />
      </main>
    </div>
  );
}