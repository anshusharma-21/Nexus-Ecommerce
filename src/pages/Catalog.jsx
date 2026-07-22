import React, { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchProducts } from '../api/products';
import { useCart } from '../components/CartContext';

export default function Catalog() {
  const { dispatch } = useCart();
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState('all');

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 400);

    return () => clearTimeout(handler);
  }, [searchTerm]);

  const { data: products, isLoading, error } = useQuery({
    queryKey: ['products'],
    queryFn: fetchProducts
  });

  if (isLoading) return <p className="page-subtitle">Loading catalog...</p>;
  if (error) return <p className="page-subtitle">Error fetching products!</p>;

  const categories = ['all', ...new Set(products?.map(p => p.category) || [])];

  const filteredProducts = products?.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(debouncedSearch.toLowerCase());
    const matchesCategory = selectedCat === 'all' || product.category === selectedCat;
    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      <h2 className="page-title">Explore Catalog</h2>
      <p className="page-subtitle">Browse fashion, dresses, electronics and home items.</p>

      <input
        type="text"
        placeholder="Search products..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />

      <div className="category-wrapper">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCat(cat)}
            className={`category-btn ${selectedCat === cat ? 'active' : ''}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="product-grid">
        {filteredProducts?.map(product => (
          <div key={product.id} className="product-card">
            <div>
              <img src={product.image} alt={product.name} className="product-image" />
              <div className="product-category">{product.category}</div>
              <h4 className="product-name">{product.name}</h4>
            </div>

            <div className="product-bottom">
              <span className="product-price">₹{product.price}</span>
              <button
                className="btn-add-cart"
                onClick={() => dispatch({ type: 'ADD_TO_CART', payload: product })}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts?.length === 0 && (
        <p className="page-subtitle">No products found matching your search.</p>
      )}
    </div>
  );
}