import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AdminProvider, useAdmin } from "./context/AdminContext"; // Adjust import path as needed
import AdminPanel from "./pages/AdminPanel"; // Adjust import path as needed
import AdminLogin from "./pages/AdminLogin"; // Adjust import path as needed
import { Loader } from 'lucide-react';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAdmin();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-blue-800 to-purple-900">
        <div className="text-white text-center">
          <Loader className="w-8 h-8 animate-spin mx-auto mb-4" />
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  return isAuthenticated ? children : <Navigate to="/admin/login" replace />;
};

// Main App Routes Component (needs to be inside AdminProvider)
const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Admin Login Route */}
        <Route path="/admin/login" element={<AdminLogin />} />
        
        {/* Protected Admin Panel Route */}
        <Route 
          path="/admin" 
          element={
            <ProtectedRoute>
              <AdminPanel />
            </ProtectedRoute>
          } 
        />
        
        {/* Redirect root to admin for now - you can change this */}
        <Route path="/" element={<Navigate to="/admin" replace />} />
        
        {/* Catch all route - redirect to admin */}
        <Route path="*" element={<Navigate to="/admin" replace />} />
        
        {/* Add other routes here as needed */}
        {/* Example routes you might want to add:
        <Route path="/home" element={<HomePage />} />
        <Route path="/dashboard" element={<UserDashboard />} />
        */}
      </Routes>
    </BrowserRouter>
  );
};



export default App;