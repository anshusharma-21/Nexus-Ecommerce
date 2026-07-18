import React from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { LayoutDashboard, ShoppingCart, LogOut } from 'lucide-react';

export default function AdminLayout() {
  const navigate = useNavigate();

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      <aside style={{ width: '220px', backgroundColor: '#1e293b', color: '#fff', padding: '20px' }}>
        <h3 style={{ marginBottom: '30px' }}>Nexus Admin</h3>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li style={{ marginBottom: '15px' }}>
            <Link to="/admin" style={{ color: '#fff', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <LayoutDashboard size={16} /> Dashboard
            </Link>
          </li>
          <li style={{ marginBottom: '15px' }}>
            <Link to="#" style={{ color: '#fff', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <ShoppingCart size={16} /> Products
            </Link>
          </li>
          <li style={{ marginTop: '50px' }}>
            <button onClick={() => { localStorage.removeItem('isAdmin'); navigate('/login'); }} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', padding: 0 }}>
              <LogOut size={16} /> Logout
            </button>
          </li>
        </ul>
      </aside>

      <main style={{ flex: 1, padding: '30px', backgroundColor: '#f8fafc' }}>
        <Outlet />
      </main>
    </div>
  );
}