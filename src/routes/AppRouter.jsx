import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import PublicLayout from '../layouts/PublicLayout';
import AdminLayout from '../layouts/AdminLayout';
import AuthGuard from '../components/AuthGuard';
import Catalog from '../pages/Catalog';
import Login from '../pages/Login';
import AdminDashboard from '../pages/AdminDashboard';

const router = createBrowserRouter([
  {
    path: '/',
    element: <PublicLayout />,
    children: [
      { path: '', element: <Catalog /> },
      { path: 'login', element: <Login /> }
    ]
  },
  {
    path: '/admin',
    element: <AuthGuard><AdminLayout /></AuthGuard>,
    children: [
      { path: '', element: <AdminDashboard /> }
    ]
  }
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}














