import React from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, User } from 'lucide-react';

export default function PublicLayout() {
  const navigate = useNavigate();
  const isAdmin = localStorage.getItem('isAdmin') === 'true';

  return (
    <div style={{ fontFamily: 'sans-serif', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '15px 30px', borderBottom: '1px solid #ddd', backgroundColor: '#fff' }}>
        <Link to="/" style={{ fontSize: '20px', fontWeight: 'bold', textDecoration: 'none', color: '#000' }}>Nexus Store</Link>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <Link to="/" style={{ textDecoration: 'none', color: '#333' }}>Home</Link>
          {isAdmin && <Link to="/admin" style={{ textDecoration: 'none', color: 'blue', fontWeight: 'bold' }}>Admin Portal</Link>}
          <ShoppingBag size={20} style={{ cursor: 'pointer' }} />
          <User size={20} onClick={() => navigate('/login')} style={{ cursor: 'pointer' }} />
        </div>
      </nav>

      <main style={{ flex: 1, padding: '30px' }}>
        <Outlet />
      </main>

      <footer style={{ textAlign: 'center', padding: '20px', borderTop: '1px solid #ddd', backgroundColor: '#f9f9f9' }}>
        &copy; {new Date().getFullYear()} Nexus E-Commerce. All rights reserved.
      </footer>
    </div>
  );
}