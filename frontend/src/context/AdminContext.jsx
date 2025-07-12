import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AdminContext = createContext();

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
};

export const AdminProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  // Set token to Axios default headers
  const setAxiosAuthHeader = (token) => {
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
      delete axios.defaults.headers.common['Authorization'];
    }
  };

  const getAuthToken = () => localStorage.getItem('adminToken');

  const checkAuthStatus = async () => {
    const token = getAuthToken();
    if (!token) return setLoading(false);

    setAxiosAuthHeader(token);

    try {
      const { data } = await axios.get('/api/admin/meadmin');
      setIsAuthenticated(true);
      setAdmin(data);
    } catch (error) {
      console.error('Auth check failed:', error);
      localStorage.removeItem('adminToken');
      setIsAuthenticated(false);
      setAdmin(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const login = async (email, password) => {
    try {
      const { data } = await axios.post('/api/admin/admin-login', { email, password });
      localStorage.setItem('adminToken', data.token);
      setAxiosAuthHeader(data.token);
      setIsAuthenticated(true);
      setAdmin(data.user); // `user` returned from backend
      return { success: true, message: 'Login successful' };
    } catch (error) {
      console.error('Login error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Login failed',
      };
    }
  };

  const logout = async () => {
    try {
      const token = getAuthToken();
      if (token) {
        await axios.post('/api/admin/logoutAdmin');
      }
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      localStorage.removeItem('adminToken');
      setAxiosAuthHeader(null);
      setIsAuthenticated(false);
      setAdmin(null);
    }
  };

  const makeAuthenticatedRequest = async (url, options = {}) => {
    try {
      const response = await axios({ url, ...options });
      return response;
    } catch (error) {
      if (error.response?.status === 401) {
        logout();
        throw new Error('Unauthorized');
      }
      throw error;
    }
  };

   async function fetchUser() {
    try {
      const { data } = await axios.get("/api/admin/meadmin");
      setAdmin(data);
      setIsAuthenticated(true);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchUser();
  }, []);

  const value = {
    isAuthenticated,
    admin,
    loading,
    login,
    logout,
    getAuthToken,
    makeAuthenticatedRequest,
    
  };

  return (
    <AdminContext.Provider value={value}>
      {children}
    </AdminContext.Provider>
  );
};
