import React, { useState, useEffect } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export default function AdminDashboard() {
  const queryClient = useQueryClient();
  const [products, setProducts] = useState([]);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('beauty');
  const [image, setImage] = useState('');

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('adminProducts') || '[]');
    setProducts(saved);
  }, []);

  const getAutoImage = (prodName, prodCat) => {
    if (image && image.trim() !== '') return image;
    const lower = (prodName + ' ' + prodCat).toLowerCase();
    if (lower.includes('lip') || lower.includes('makeup') || lower.includes('beauty')) {
      return 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400&q=80';
    } else if (lower.includes('watch')) {
      return 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80';
    }
    return 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&q=80';
  };

  const addMutation = useMutation({
    mutationFn: async (newProduct) => {
      const existing = JSON.parse(localStorage.getItem('adminProducts') || '[]');
      const updated = [newProduct, ...existing];
      localStorage.setItem('adminProducts', JSON.stringify(updated));
      return updated;
    },
    onSuccess: (updatedList) => {
      setProducts(updatedList);
      queryClient.invalidateQueries({ queryKey: ['products'] });
      setName('');
      setPrice('');
      setImage('');
      alert('✅ Product added via React Query Mutation!');
    }
  });

  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      const existing = JSON.parse(localStorage.getItem('adminProducts') || '[]');
      const updated = existing.filter(p => p.id !== id);
      localStorage.setItem('adminProducts', JSON.stringify(updated));
      return updated;
    },
    onSuccess: (updatedList) => {
      setProducts(updatedList);
      queryClient.invalidateQueries({ queryKey: ['products'] });
    }
  });

  const handleAdd = (e) => {
    e.preventDefault();
    if (!name || !price) return;

    const newProduct = {
      id: Date.now(),
      name,
      price: Number(price),
      category: category || 'beauty',
      image: getAutoImage(name, category),
      rating: '4.8'
    };

    addMutation.mutate(newProduct);
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this product?')) {
      deleteMutation.mutate(id);
    }
  };

  return (
    <div style={{ background: '#ffffff', border: '1px solid #f0ede6', borderRadius: '24px', padding: '35px' }}>
      <h2 className="serif-font" style={{ fontSize: '26px', color: '#152e22', marginBottom: '6px' }}>
        Admin Inventory Management
      </h2>
      <p style={{ color: '#666', fontSize: '13px', marginBottom: '28px' }}>
        Add or delete items using React Query Mutations.
      </p>

      <form onSubmit={handleAdd} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 2fr 1fr', gap: '12px', background: '#f5f3ec', padding: '20px', borderRadius: '16px', marginBottom: '30px' }}>
        <input type="text" placeholder="Product Name" value={name} onChange={e => setName(e.target.value)} required style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid #dcd7c9' }} />
        <input type="number" placeholder="Price (₹)" value={price} onChange={e => setPrice(e.target.value)} required style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid #dcd7c9' }} />
        <input type="text" placeholder="Category" value={category} onChange={e => setCategory(e.target.value)} style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid #dcd7c9' }} />
        <input type="text" placeholder="Image URL (Optional)" value={image} onChange={e => setImage(e.target.value)} style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid #dcd7c9' }} />
        <button type="submit" className="btn-forest-primary" style={{ padding: '10px' }} disabled={addMutation.isPending}>
          {addMutation.isPending ? 'Adding...' : '+ Add Product'}
        </button>
      </form>

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '14px' }}>
          <thead>
            <tr style={{ background: '#f5f3ec', borderBottom: '2px solid #e6e2d6' }}>
              <th style={{ padding: '14px' }}>ID</th>
              <th style={{ padding: '14px' }}>Name</th>
              <th style={{ padding: '14px' }}>Price</th>
              <th style={{ padding: '14px' }}>Category</th>
              <th style={{ padding: '14px' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0 ? (
              <tr><td colSpan="5" style={{ padding: '20px', textAlign: 'center', color: '#888' }}>No admin products added yet.</td></tr>
            ) : (
              products.map(p => (
                <tr key={p.id} style={{ borderBottom: '1px solid #f0ede6' }}>
                  <td style={{ padding: '14px', color: '#888', fontSize: '12px' }}>#{p.id}</td>
                  <td style={{ padding: '14px', fontWeight: 'bold' }}>{p.name}</td>
                  <td style={{ padding: '14px', fontWeight: 'bold', color: '#1b3b2b' }}>₹{p.price}</td>
                  <td style={{ padding: '14px', textTransform: 'capitalize' }}>{p.category}</td>
                  <td style={{ padding: '14px' }}>
                    <button onClick={() => handleDelete(p.id)} style={{ background: '#ef4444', color: '#fff', border: 'none', padding: '6px 14px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '12px' }}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}