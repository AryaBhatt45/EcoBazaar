import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Login } from './pages/Login';
import Signup from './pages/Signup';
import { Dashboard } from './pages/Dashboard';
import SellerUpload from './pages/SellerUpload';
import { CheckoutCart } from './pages/CheckoutCart';
import AdminLogin from './pages/AdminLogin';
import { AdminPanel } from './pages/AdminPanel';
import { ProtectedRoute } from './components/ProtectedRoute';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminPanel />} />

        {/* Public storefront */}
        <Route path="/" element={<Dashboard />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute allowedRole="buyer">
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* Protected Checkout Route (Koi bhi logged-in user khol sakta hai) */}
        <Route
          path="/checkout"
          element={
            <ProtectedRoute>
              <CheckoutCart />
            </ProtectedRoute>
          }
        />

        {/* Protected Seller Route (Sirf aur sirf 'seller' role wala hi khol payega) */}
        <Route
          path="/seller"
          element={
            <ProtectedRoute allowedRole="seller">
              <SellerUpload />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;