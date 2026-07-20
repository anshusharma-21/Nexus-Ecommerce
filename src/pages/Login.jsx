import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();

  const handleAdminLogin = () => {
    localStorage.setItem('isAdmin', 'true');
    navigate('/admin');
  };

  const handleLogout = () => {
    localStorage.removeItem('isAdmin');
    alert('Logged out');
  };

  return (
    <div className="login-box">
      <h2>Admin Authentication</h2>
      <p className="page-subtitle">Toggle Admin State for testing Protected Routes:</p>
      
      <button onClick={handleAdminLogin} className="btn-green">
        Login as Admin
      </button>

      <button onClick={handleLogout} className="btn-red">
        Logout / Clear Auth
      </button>
    </div>
  );
}