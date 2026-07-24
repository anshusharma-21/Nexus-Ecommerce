import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';
import { CartProvider } from './components/CartContext';
import PublicLayout from './layouts/PublicLayout';
import AdminLayout from './layouts/AdminLayout';
import AuthGuard from './components/AuthGuard';
import Catalog from './pages/Catalog';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import { ErrorBoundary } from './components/ErrorBoundary';
import { fetchProducts } from './api/products';

const queryClient = new QueryClient();

// 🛍️ Centralized Extra Products (Shared between Navbar Wishlist & Catalog)
export const extraCategoryProducts = [
  // 📱 Smartphones & Tech
  { id: 'ph-1', name: 'Nova 2 5G (Massive 6000mAh)', category: 'electronics', price: 13999, originalPrice: 17499, rating: '4.8', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&q=80', description: 'Latest 5G Android phone with 50MP AI Camera & all-day battery.' },
  { id: 'ph-2', name: 'Moto Edge 70 Transparent Back Cover', category: 'electronics', price: 172, originalPrice: 999, rating: '4.5', image: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=500&q=80', description: 'Ultra clear shockproof back case.' },

  // 👗 Women's Wear & Monsoon Dresses
  { id: 'w-1', name: 'Floral Rain-proof Summer Maxi Dress', category: 'women-wear', price: 1299, originalPrice: 1999, rating: '4.9', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&q=80', description: 'Lightweight breathable floral dress perfect for summer.' },
  { id: 'w-2', name: 'Elegant Satin Evening Gown', category: 'women-wear', price: 2499, originalPrice: 3499, rating: '4.8', image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=500&q=80', description: 'Stunning floor-length satin evening gown.' },
  { id: 'w-3', name: 'Chic Crop Top & Skirt Set', category: 'women-wear', price: 999, originalPrice: 1499, rating: '4.7', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&q=80', description: 'Trendy casual crop top set.' },

  // 👔 Men's Wear
  { id: 'm-1', name: 'Allen Solly Solid Cotton Polo Shirt', category: 'men-wear', price: 566, originalPrice: 1099, rating: '4.8', image: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=500&q=80', description: '100% pure breathable cotton polo t-shirt.' },
  { id: 'm-2', name: 'Vintage Blue Denim Jacket', category: 'men-wear', price: 2199, originalPrice: 2999, rating: '4.9', image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=500&q=80', description: 'Rugged and stylish classic denim jacket.' },

  // 👜 Handbags & Jewelry
  { id: 'b-1', name: 'Designer Leather Tote Bag', category: 'bags', price: 1599, originalPrice: 2499, rating: '4.9', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&q=80', description: 'Spacious genuine leather tote bag.' },
  { id: 'j-1', name: '18K Gold Plated Chain Necklace', category: 'jewelry', price: 1299, originalPrice: 1899, rating: '4.9', image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500&q=80', description: 'Anti-tarnish elegant gold chain.' },

  // 🧴 Skincare & Fragrances
  { id: 'sk-1', name: 'Vitamin C Glow Face Serum', category: 'skincare', price: 699, originalPrice: 999, rating: '4.9', image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&q=80', description: 'Deeply brightening Vitamin C serum.' },
  { id: 'p-1', name: 'Chanel Luxury Eau De Parfum', category: 'perfumes', price: 2999, originalPrice: 3999, rating: '4.9', image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=500&q=80', description: 'Long-lasting floral French perfume.' }
];

export default function App() {
  const [search, setSearch] = useState('');
  const [likedProducts, setLikedProducts] = useState(() => {
    return JSON.parse(localStorage.getItem('userWishlist') || '[]');
  });

  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <CartProvider>
          <Router>
            <AppRoutes 
              search={search} 
              setSearch={setSearch} 
              likedProducts={likedProducts} 
              setLikedProducts={setLikedProducts} 
            />
          </Router>
        </CartProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

function AppRoutes({ search, setSearch, likedProducts, setLikedProducts }) {
  const { data: apiProducts } = useQuery({ queryKey: ['products'], queryFn: fetchProducts });
  const adminProducts = JSON.parse(localStorage.getItem('adminProducts') || '[]');

  // Combine ALL products so PublicLayout and Catalog see the exact same list!
  const allProducts = [...adminProducts, ...extraCategoryProducts, ...(apiProducts || [])];

  return (
    <Routes>
      <Route path="/" element={<PublicLayout search={search} setSearch={setSearch} likedProducts={likedProducts} setLikedProducts={setLikedProducts} allProducts={allProducts} />}>
        <Route index element={<Catalog search={search} likedProducts={likedProducts} setLikedProducts={setLikedProducts} allProducts={allProducts} />} />
        <Route path="login" element={<Login />} />
      </Route>

      <Route 
        path="/admin" 
        element={
          <AuthGuard>
            <AdminLayout />
          </AuthGuard>
        }
      >
        <Route index element={<AdminDashboard />} />
      </Route>
    </Routes>
  );
}