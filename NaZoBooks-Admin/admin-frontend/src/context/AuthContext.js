import React, { createContext, useState, useContext, useEffect } from 'react';
import { adminLogin, getAdminProfile } from '../services/auth';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      getAdminProfile()
        .then(adminData => {
          setAdmin(adminData);
          setLoading(false);
        })
        .catch(err => {
          localStorage.removeItem('adminToken');
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (username, password) => {
    try {
      setError('');
      const response = await adminLogin(username, password);
      setAdmin(response);
      localStorage.setItem('adminToken', response.token);
      return response;
    } catch (error) {
      setError(error.response?.data?.message || 'Login failed');
      throw error;
    }
  };

  const logout = () => {
    setAdmin(null);
    localStorage.removeItem('adminToken');
  };

  const value = {
    admin,
    login,
    logout,
    error,
    setError
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};