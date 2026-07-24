import React, { useState, useEffect, useRef } from 'react';
import { useCart } from '../components/CartContext';

export default function Catalog({ search, likedProducts = [], setLikedProducts, allProducts = [] }) {
  const { dispatch } = useCart();
  const [selectedCat, setSelectedCat] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const productsSectionRef = useRef(null);
  const widestScrollRef = useRef(null);
  const monsoonScrollRef = useRef(null);
  
  const [currentBanner, setCurrentBanner] = useState(0);

  const bannerSlides = [
    { id: 1, tag: "EXCLUSIVE OFFER JUST FOR YOU!", title: "GET 15% OFF", sub: "On your next order", code: "WELCOME15", bg: "#1b3b2b", icon: "🏷️" },
    { id: 2, tag: "SMART WEARABLE SALE", title: "SMART WATCHES UP TO 80% OFF", sub: "Best deal online on premium watches", code: "WATCH80", bg: "#0f2d1f", icon: "⌚" },
    { id: 3, tag: "BEAUTY & COSMETICS DROPS", title: "FLAT 30% OFF ON BEAUTY", sub: "Top makeup and skincare brands", code: "BEAUTY30", bg: "#2d1b28", icon: "💄" },
    { id: 4, tag: "FASHION FESTIVAL", title: "BUY 2 GET 1 FREE", sub: "On all latest clothing & shoes collection", code: "FASHION3", bg: "#1f2937", icon: "👗" },
    { id: 5, tag: "ELECTRONICS MEGA DEALS", title: "EXTENDED WARRANTY FREE", sub: "On all laptops, audio and gadgets", code: "ELEC2026", bg: "#1e3a8a", icon: "🎧" }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % bannerSlides.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [bannerSlides.length]);

  const topCategories = [
    { name: 'all', label: 'All Items', img: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=300&q=80' },
    { name: 'women-wear', label: "Women's Wear", img: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=300&q=80' },
    { name: 'men-wear', label: "Men's Wear", img: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=300&q=80' },
    { name: 'electronics', label: 'Mobiles & Tech', img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&q=80' },
    { name: 'shoes', label: 'Footwear', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&q=80' },
    { name: 'bags', label: 'Handbags', img: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=300&q=80' },
    { name: 'jewelry', label: 'Jewellery', img: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=300&q=80' },
    { name: 'eyewear', label: 'Sunglasses', img: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=300&q=80' },
    { name: 'beauty', label: 'Cosmetics', img: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300&q=80' },
    { name: 'skincare', label: 'Skincare', img: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=300&q=80' },
    { name: 'perfumes', label: 'Fragrances', img: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=300&q=80' },
    { name: 'icecream', label: 'Ice Creams', img: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=300&q=80' }
  ];

  const monsoonSpecialItems = [
    { 
      id: 'm1', 
      title: "Waterproof Rain Jackets", 
      offer: "Min. 40% Off", 
      img: "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=500&q=80" // Yellow Raincoat
    },
    { 
      id: 'm2', 
      title: "Quick-Dry Rain Coats", 
      offer: "Under ₹899", 
      img: "https://images.unsplash.com/photo-1508873696983-2df515122519?auto=format&fit=crop&w=500&q=80" // Hooded Coat
    },
    { 
      id: 'm3', 
      title: "Waterproof Footwear", 
      offer: "Flat 50% Off", 
      img: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&w=500&q=80" // Blue Waterproof Rain Boots
    },
    { 
      id: 'm4', 
      title: "Compact Automatic Umbrellas", 
      offer: "From ₹299", 
      img: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=500&q=80" // Real Rain Umbrella
    },
    { 
      id: 'm5', 
      title: "Floral Monsoon Dresses", 
      offer: "Special Drop", 
      img: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=500&q=80" // Floral Dress
    }
  ];

  const widestCollectionItems = [
    { id: 'w1', title: "Milton & Cello Bottles", offer: "From ₹99", img: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=300&q=80" },
    { id: 'w2', title: "Remote Control Monster Truck", offer: "Min. 40% Off", img: "https://images.unsplash.com/photo-1594787318286-3d835c1d207f?w=300&q=80" },
    { id: 'w3', title: "boAt & Mivi Wireless Neckband", offer: "Buy Now!", img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&q=80" },
    { id: 'w4', title: "Premium Luxury Watches", offer: "Min. 70% Off", img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=300&q=80" },
    { id: 'w5', title: "Smart Noise Cancelling Headphones", offer: "Under ₹1999", img: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=300&q=80" }
  ];

  const scrollWidest = (direction) => {
    if (widestScrollRef.current) {
      const scrollAmount = direction === 'left' ? -320 : 320;
      widestScrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const scrollMonsoon = (direction) => {
    if (monsoonScrollRef.current) {
      const scrollAmount = direction === 'left' ? -320 : 320;
      monsoonScrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (search && search.trim() !== '' && productsSectionRef.current) {
      productsSectionRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [search]);

  const scrollToProducts = () => {
    if (productsSectionRef.current) {
      productsSectionRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleLike = (e, id) => {
    e.stopPropagation();
    let updated;
    if (likedProducts.some(item => String(item) === String(id))) {
      updated = likedProducts.filter(item => String(item) !== String(id));
    } else {
      updated = [...likedProducts, id];
    }
    setLikedProducts(updated);
    localStorage.setItem('userWishlist', JSON.stringify(updated));
  };

  const filteredProducts = (allProducts || []).filter(product => {
    const query = (search || '').toLowerCase().trim();
    const name = (product.name || '').toLowerCase();
    const cat = (product.category || '').toLowerCase();

    const isElectronics = cat.includes('laptop') || cat.includes('smartphone') || cat.includes('mobile') || cat.includes('electronic') || name.includes('phone') || name.includes('macbook') || name.includes('laptop');

    const matchesSearch = !query || name.includes(query) || cat.includes(query);

    let matchesCategory = false;

    if (selectedCat === 'all') {
      matchesCategory = true;
    } else if (selectedCat === 'women-wear') {
      matchesCategory = !isElectronics && (cat === 'women-wear' || cat.includes('womens-dresses') || name.includes('dress') || name.includes('gown') || name.includes('kurti'));
    } else if (selectedCat === 'men-wear') {
      matchesCategory = !isElectronics && (cat === 'men-wear' || cat.includes('mens-shirts') || name.includes('shirt') || name.includes('jacket') || name.includes('polo'));
    } else if (selectedCat === 'shoes') {
      matchesCategory = !isElectronics && (cat === 'shoes' || name.includes('shoe') || name.includes('sneaker') || name.includes('heel'));
    } else if (selectedCat === 'bags') {
      matchesCategory = !isElectronics && (cat === 'bags' || name.includes('bag') || name.includes('tote'));
    } else if (selectedCat === 'jewelry') {
      matchesCategory = !isElectronics && (cat === 'jewelry' || name.includes('necklace') || name.includes('gold'));
    } else if (selectedCat === 'eyewear') {
      matchesCategory = !isElectronics && (cat === 'eyewear' || name.includes('sunglass'));
    } else if (selectedCat === 'skincare') {
      matchesCategory = !isElectronics && !name.includes('ice cream') && (cat === 'skincare' || name.includes('serum') || name.includes('face wash'));
    } else if (selectedCat === 'beauty') {
      matchesCategory = !isElectronics && (cat === 'beauty' || name.includes('lipstick') || name.includes('palette'));
    } else if (selectedCat === 'perfumes') {
      matchesCategory = cat === 'perfumes' || name.includes('parfum') || name.includes('perfume');
    } else if (selectedCat === 'icecream') {
      matchesCategory = cat === 'icecream' || name.includes('ice cream') || name.includes('sundae');
    } else if (selectedCat === 'electronics') {
      matchesCategory = isElectronics || cat.includes('electronics') || name.includes('headphone') || name.includes('camera') || name.includes('phone') || name.includes('cover');
    } else {
      matchesCategory = cat.includes(selectedCat.toLowerCase()) || name.includes(selectedCat.toLowerCase());
    }

    return matchesSearch && matchesCategory;
  });

  const activeSlide = bannerSlides[currentBanner];

  return (
    <>
      <div className="page-wrapper">
        
        <section className="hero-card">
          <div className="hero-left-box">
            <span className="hero-tagline">⚡ TOP BRANDS • BIG SAVINGS • INSTANT JOY</span>
            <h1 className="serif-font hero-heading">Everything You Need. Anything You Want.</h1>
            <p className="hero-description">
              Say hello to effortless shopping! Explore our all-in-one catalog packed with unbeatable offers, exclusive drops, and everyday luxury.
            </p>
            <div className="hero-action-row">
              <button className="btn-forest-primary" onClick={scrollToProducts}>
                EXPLORE STORE NOW →
              </button>
            </div>
          </div>
          <div className="hero-dual-showcase">
            <img src="/couple-cart.png" alt="Happy Couple" className="hero-img-couple" onError={(e) => { e.target.src = "https://freepngimg.com/download/shopping_bags/7-2-shopping-bags-png-hd.png"; }} />
            <img src="/itembag.png" alt="Bag" className="hero-img-bag" onError={(e) => { e.target.src = "https://png.pngtree.com/png-clipart/20230508/original/pngtree-3d-shopping-cart-model-png-image_9151528.png"; }} />
          </div>
        </section>

        <div className="feature-grid">
          <div className="feature-box"><div className="feature-icon-circle">🚚</div><div><div className="feature-title">FREE SHIPPING</div><div className="feature-sub">On orders over $75</div></div></div>
          <div className="feature-box"><div className="feature-icon-circle">🛡️</div><div><div className="feature-title">SECURE PAYMENT</div><div className="feature-sub">100% safe & secure</div></div></div>
          <div className="feature-box"><div className="feature-icon-circle">🔄</div><div><div className="feature-title">EASY RETURNS</div><div className="feature-sub">30-day return policy</div></div></div>
          <div className="feature-box"><div className="feature-icon-circle">🎧</div><div><div className="feature-title">24/7 SUPPORT</div><div className="feature-sub">We're here to help</div></div></div>
        </div>

        <div className="auto-banner-carousel" style={{ backgroundColor: activeSlide.bg }}>
          <button className="carousel-arrow left" onClick={() => setCurrentBanner((prev) => (prev - 1 + bannerSlides.length) % bannerSlides.length)}>‹</button>
          <div className="coupon-left">
            <span style={{ fontSize: '36px' }}>{activeSlide.icon}</span>
            <div>
              <span className="coupon-tag-title">{activeSlide.tag}</span>
              <div className="serif-font coupon-main-text">{activeSlide.title} <span style={{ fontSize: '15px', fontWeight: 'normal', opacity: 0.9 }}>{activeSlide.sub}</span></div>
            </div>
          </div>
          <div className="coupon-code-box">
            <span className="coupon-code-label">USE CODE:</span>
            <span className="coupon-code-value">{activeSlide.code}</span>
          </div>
          <button className="carousel-arrow right" onClick={() => setCurrentBanner((prev) => (prev + 1) % bannerSlides.length)}>›</button>
          <div className="carousel-dots">
            {bannerSlides.map((slide, idx) => (
              <span key={slide.id} className={`dot ${idx === currentBanner ? 'active' : ''}`} onClick={() => setCurrentBanner(idx)} />
            ))}
          </div>
        </div>

        <section className="top-categories-section">
          <div className="section-header-left">
            <h2 className="section-main-heading">Shop From <span style={{ color: '#0284c7' }}>Top Categories</span></h2>
          </div>

          <div className="circle-categories-wrapper">
            <div className="circle-categories-track">
              {topCategories.map((cat, idx) => (
                <div 
                  key={`cat1-${idx}`} 
                  className={`circle-cat-item ${selectedCat === cat.name ? 'active' : ''}`}
                  onClick={() => { setSelectedCat(cat.name); scrollToProducts(); }}
                >
                  <div className="circle-img-ring">
                    <img src={cat.img} alt={cat.label} />
                  </div>
                  <span className="circle-cat-label">{cat.label}</span>
                </div>
              ))}
              {topCategories.map((cat, idx) => (
                <div 
                  key={`cat2-${idx}`} 
                  className={`circle-cat-item ${selectedCat === cat.name ? 'active' : ''}`}
                  onClick={() => { setSelectedCat(cat.name); scrollToProducts(); }}
                >
                  <div className="circle-img-ring">
                    <img src={cat.img} alt={cat.label} />
                  </div>
                  <span className="circle-cat-label">{cat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="monsoon-pink-container">
          <h2 className="widest-title" style={{ color: '#8b093d' }}> Monsoon Essentials</h2>
          <button className="widest-scroll-btn left" onClick={() => scrollMonsoon('left')}>‹</button>
          <button className="widest-scroll-btn right" onClick={() => scrollMonsoon('right')}>›</button>

          <div className="widest-scroll-track" ref={monsoonScrollRef}>
            {monsoonSpecialItems.map(item => (
              <div key={item.id} className="widest-card" onClick={() => { setSelectedCat('women-wear'); scrollToProducts(); }}>
                <div className="widest-img-box">
                  <img 
                    src={item.img} 
                    alt={item.title} 
                    onError={(e) => { 
                      e.target.onerror = null; 
                      e.target.src = "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&q=80"; 
                    }} 
                  />
                </div>
                <div className="widest-card-title">{item.title}</div>
                <div className="widest-card-offer" style={{ color: '#be185d' }}>{item.offer}</div>
              </div>
            ))}
          </div>
        </section>
        <section className="widest-collection-container">
          <h2 className="widest-title">Widest collection</h2>
          <button className="widest-scroll-btn left" onClick={() => scrollWidest('left')}>‹</button>
          <button className="widest-scroll-btn right" onClick={() => scrollWidest('right')}>›</button>

          <div className="widest-scroll-track" ref={widestScrollRef}>
            {widestCollectionItems.map(item => (
              <div key={item.id} className="widest-card" onClick={scrollToProducts}>
                <div className="widest-img-box"><img src={item.img} alt={item.title} /></div>
                <div className="widest-card-title">{item.title}</div>
                <div className="widest-card-offer">{item.offer}</div>
              </div>
            ))}
          </div>
        </section>

        <div ref={productsSectionRef} style={{ paddingTop: '10px' }}></div>

      
        <section style={{ marginBottom: '60px' }}>
          <div className="section-header-center">
            <h2 className="serif-font main-big-heading">
              {search 
                ? `SEARCH RESULTS FOR "${search.toUpperCase()}"` 
                : selectedCat !== 'all' 
                ? `${selectedCat.toUpperCase().replace('-', ' ')} COLLECTION (${filteredProducts.length})` 
                : 'EXPLORE COLLECTION'}
            </h2>
          </div>

          {filteredProducts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '50px 20px', background: '#ffffff', borderRadius: '20px', border: '1px solid #f0ede6' }}>
              <h3 style={{ fontSize: '18px', color: '#1b241e' }}>🔍 No products found matching "{search || selectedCat}"</h3>
            </div>
          ) : (
            <div className="product-cards-grid">
              {filteredProducts.map(product => {
                const isLiked = likedProducts.some(id => String(id) === String(product.id));
                return (
                  <div key={product.id} className="urban-product-card">
                    <button className="wishlist-heart-btn" onClick={(e) => toggleLike(e, product.id)}>
                      {isLiked ? '❤️' : '🤍'}
                    </button>
                    
                    <div style={{ cursor: 'pointer' }} onClick={() => setSelectedProduct(product)}>
                      <div className="product-img-wrapper"><img src={product.image} alt={product.name} /></div>
                      <div className="urban-card-title">{product.name}</div>
                      <div className="urban-card-rating">★★★★★ ({product.rating || '4.8'})</div>
                      
                      <div className="urban-card-price">
                        ₹{product.price} 
                        {product.originalPrice && <span className="original-price-strike">₹{product.originalPrice}</span>}
                      </div>
                    </div>

                    <button className="btn-card-buy" onClick={() => dispatch({ type: 'ADD_TO_CART', payload: product })}>
                      + ADD
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <section style={{ marginBottom: '70px' }}>
          <div className="section-header-center">
            <span className="section-sub-tag">CUSTOMER LOVE</span>
            <h2 className="serif-font section-main-heading">Trusted by Thousands</h2>
          </div>
          <div className="testimonials-grid">
            <div className="testimonial-card"><div className="stars-row">★★★★★</div><p className="review-quote">"Amazing quality, fast delivery and excellent customer service!"</p><div className="reviewer-name">— Jessica M.</div></div>
            <div className="testimonial-card"><div className="stars-row">★★★★★</div><p className="review-quote">"Products arrived carefully packed and exactly as described."</p><div className="reviewer-name">— Sarah T.</div></div>
            <div className="testimonial-card"><div className="stars-row">★★★★★</div><p className="review-quote">"Great prices and discounts. Very smooth experience!"</p><div className="reviewer-name">— Michael B.</div></div>
          </div>
        </section>

      </div>
        {selectedProduct && (
        <div className="product-modal-overlay" onClick={() => setSelectedProduct(null)}>
          <div className="product-modal-card" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setSelectedProduct(null)}>✕</button>
            
            <div className="modal-content-grid">
              <div className="modal-img-box">
                <img src={selectedProduct.image} alt={selectedProduct.name} />
              </div>

              <div className="modal-details-box">
                <span className="modal-category-tag">{selectedProduct.category || 'General'}</span>
                <h2 className="serif-font modal-product-title">{selectedProduct.name}</h2>
                <div className="modal-brand">Brand: <strong>{selectedProduct.brand || 'Urban Premium'}</strong></div>
                <div className="modal-rating-row">
                  ★★★★★ <span style={{ color: '#0284c7', fontWeight: 'bold' }}>{selectedProduct.rating || '4.8'} / 5 Rating</span> (120+ Verified Buyers)
                </div>

                <div className="modal-price-tag">
                  ₹{selectedProduct.price} <span className="modal-old-price">₹{selectedProduct.originalPrice || Math.round(selectedProduct.price * 1.25)}</span>
                  <span className="modal-discount-badge">20% OFF</span>
                </div>

                <p className="modal-description">
                  {selectedProduct.description || 'Experience premium craftsmanship with this authentic product.'}
                </p>

                <div className="modal-highlights">
                  <div>✓ 100% Original Authentic Product</div>
                  <div>✓ Free 3-Day Express Delivery in India</div>
                  <div>✓ 7-Day Easy Replacement Guarantee</div>
                </div>

                <div className="modal-action-row">
                  <button 
                    className="btn-forest-primary" 
                    style={{ flex: 1, padding: '16px' }}
                    onClick={() => { dispatch({ type: 'ADD_TO_CART', payload: selectedProduct }); alert('✅ Added to Cart!'); }}
                  >
                    🛒 ADD TO CART
                  </button>
                  <button 
                    className="btn-buy-now" 
                    onClick={() => { dispatch({ type: 'ADD_TO_CART', payload: selectedProduct }); setSelectedProduct(null); alert('⚡ Proceeding to instant checkout!'); }}
                  >
                    ⚡ BUY NOW
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="back-to-top-bar" onClick={scrollToTop}>Back to top ▲</div>

      <footer className="urban-footer">
        <div className="footer-inner-container">
          <div className="footer-top-grid">
            <div>
              <h3 className="serif-font" style={{ fontSize: '24px', color: '#fde047', marginBottom: '12px' }}>URBAN CART</h3>
              <p style={{ fontSize: '13px', color: '#cbd5e1', lineHeight: '1.6' }}>Your one-stop destination for premium products at unbeatable prices.</p>
            </div>
            <div>
              <div className="footer-column-title">Get to Know Us</div>
              <ul className="footer-links-list"><li>About Urban Cart</li><li>Careers</li><li>Press Releases</li></ul>
            </div>
            <div>
              <div className="footer-column-title">Connect with Us</div>
              <ul className="footer-links-list"><li>Facebook</li><li>Twitter / X</li><li>Instagram</li></ul>
            </div>
            <div>
              <div className="footer-column-title">Make Money with Us</div>
              <ul className="footer-links-list"><li>Sell on Urban Cart</li><li>Become an Affiliate</li></ul>
            </div>
            <div>
              <div className="footer-column-title">Let Us Help You</div>
              <ul className="footer-links-list"><li>Your Account</li><li>Returns Centre</li><li>Help</li></ul>
            </div>
          </div>
          <div className="footer-bottom-text">© 2026 Urban Cart E-Commerce. All rights reserved.</div>
        </div>
      </footer>
    </>
  );
}