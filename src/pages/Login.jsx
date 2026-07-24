import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();
  const savedEmail = localStorage.getItem('rememberAdminEmail') || 'admin@nexus.com';
  const [email, setEmail] = useState(savedEmail);
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === 'admin123' || password.trim() !== '') {
      localStorage.setItem('isAdmin', 'true');
      localStorage.setItem('rememberAdminEmail', email);
      navigate('/admin');
    } else {
      alert('Incorrect Password!');
    }
  };

  return (
    <div style={{ maxWidth: '420px', margin: '60px auto', padding: '0 20px' }}>
      <div style={{
        background: '#ffffff',
        border: '1px solid #f0ede6',
        borderRadius: '24px',
        padding: '40px 32px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.03)'
      }}>
        <h2 className="serif-font" style={{ textAlign: 'center', fontSize: '26px', color: '#152e22', marginBottom: '8px' }}>
          Admin Portal Login
        </h2>
        <p style={{ textAlign: 'center', color: '#666', fontSize: '13px', marginBottom: '28px' }}>
          Enter admin credentials to manage store inventory.
        </p>

        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: '18px' }}>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: '800', color: '#1b3b2b', marginBottom: '6px', textTransform: 'uppercase' }}>
              Admin Email
            </label>
            <input 
              type="email" 
              value={email} 
              onChange={e => setEmail(e.target.value)} 
              required 
              style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', border: '1px solid #dcd7c9', outline: 'none' }}
            />
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: '800', color: '#1b3b2b', marginBottom: '6px', textTransform: 'uppercase' }}>
              Password
            </label>
            <input 
              type="password" 
              placeholder="Enter password (admin123)" 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              required 
              style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', border: '1px solid #dcd7c9', outline: 'none' }}
            />
          </div>

          <button type="submit" className="btn-forest-primary" style={{ width: '100%', padding: '14px' }}>
            Login to Dashboard
          </button>
        </form>
      </div>
    </div>
  );
}