import React from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';

export default function AdminLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('isAdmin');
    navigate('/login');
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#fcfbf9' }}>

      <aside style={{
        width: '260px',
        background: '#1b3b2b',
        color: '#ffffff',
        padding: '30px 24px',
        display: 'flex',
        flexDirection: 'column',
        justifycontent: 'space-between'
      }}>
        <div>
          <div className="serif-font" style={{ fontSize: '22px', fontWeight: 'bold', color: '#fde047', marginBottom: '35px' }}>
            🌿 Urban Admin
          </div>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <Link to="/admin" style={{
              color: '#ffffff',
              textDecoration: 'none',
              fontSize: '14px',
              fontWeight: '700',
              padding: '12px 16px',
              background: 'rgba(255, 255, 255, 0.12)',
              borderRadius: '10px'
            }}>
              📊 Dashboard
            </Link>
            <Link to="/" style={{
              color: '#cbd5e1',
              textDecoration: 'none',
              fontSize: '14px',
              fontWeight: '600',
              padding: '12px 16px'
            }}>
              🏪 View Storefront
            </Link>
          </nav>
        </div>

        <button 
          onClick={handleLogout} 
          style={{
            background: 'none',
            border: 'none',
            color: '#f87171',
            fontSize: '14px',
            fontWeight: 'bold',
            cursor: 'pointer',
            textAlign: 'left',
            padding: '12px 16px'
          }}
        >
          🚪 Logout
        </button>
      </aside>

      <main style={{ flex: 1, padding: '40px' }}>
        <Outlet />
      </main>
    </div>
  );
}