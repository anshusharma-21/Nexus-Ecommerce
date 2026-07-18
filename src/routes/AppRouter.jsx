import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import PublicLayout from '../layouts/PublicLayout';
import AdminLayout from '../layouts/AdminLayout';
import AuthGuard from '../components/AuthGuard';

const Home = () => <h2>Public Storefront (Home Page) - Products coming soon!</h2>;
const Dashboard = () => <h2>Admin Dashboard (Protected Area) - Welcome Back!</h2>;

const Login = () => {
  return (
    <div style={{ padding: '40px', textAlign: 'center', maxWidth: '400px', margin: 'auto', border: '1px solid #ccc', borderRadius: '8px', marginTop: '50px' }}>
      <h2>Mock Login Page</h2>
      <p style={{ color: '#666' }}>Toggle Admin State using local storage simulator:</p>
      <button onClick={() => { localStorage.setItem('isAdmin', 'true'); window.location.href = '/admin'; }} style={{ padding: '10px 20px', backgroundColor: '#22c55e', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '4px', width: '100%', marginBottom: '10px' }}>
        Login as Admin
      </button>
      <button onClick={() => { localStorage.removeItem('isAdmin'); alert('Logged out/Auth Cleared'); }} style={{ padding: '10px 20px', backgroundColor: '#ef4444', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '4px', width: '100%' }}>
        Clear Admin Status (Logout)
      </button>
    </div>
  );
};

const router = createBrowserRouter([
  
  {
    path: '/',
    element: <PublicLayout />,
    children: [
      { path: '', element: <Home /> },
      { path: 'login', element: <Login /> }
    ]
  },
  {
    path: '/admin',
    element: <AuthGuard><AdminLayout /></AuthGuard>,
    children: [
      { path: '', element: <Dashboard /> }
    ]
  }
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}