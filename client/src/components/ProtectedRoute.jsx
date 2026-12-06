import React from 'react';
import { Navigate } from 'react-router-dom';

export const ProtectedRoute = ({ children, allowedRole }) => {
  const storedUser = localStorage.getItem('user');

  if (!storedUser) {
    return <Navigate to="/login" replace />;
  }

  let user;
  try {
    user = JSON.parse(storedUser);
  } catch {
    localStorage.removeItem('user');
    return <Navigate to="/login" replace />;
  }

  const role = String(user.role || '').trim().toLowerCase();
  if (role !== 'buyer' && role !== 'seller') {
    localStorage.removeItem('user');
    return <Navigate to="/login" replace />;
  }

  if (allowedRole && role !== allowedRole) {
    return <Navigate to={role === 'seller' ? '/seller' : '/dashboard'} replace />;
  }

  return children;
};