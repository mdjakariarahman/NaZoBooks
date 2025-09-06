import React from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Sidebar from './components/Layout/Sidebar';
import Header from './components/Layout/Header';
import Login from './components/Auth/Login';
import Dashboard from './pages/Dashboard';
import Books from './pages/Books';
import Users from './pages/Users';
import Orders from './pages/Orders';
import './App.css';

const ProtectedRoute = ({ children }) => {
  const { admin } = useAuth();
  return admin ? children : <Navigate to="/admin/login" />;
};

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/admin/login" element={<Login />} />
          <Route 
            path="/admin" 
            element={
              <ProtectedRoute>
                <div className="app">
                  <Sidebar />
                  <div className="main-content">
                    <Header />
                    <Dashboard />
                  </div>
                </div>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/books/*" 
            element={
              <ProtectedRoute>
                <div className="app">
                  <Sidebar />
                  <div className="main-content">
                    <Header />
                    <Books />
                  </div>
                </div>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/users" 
            element={
              <ProtectedRoute>
                <div className="app">
                  <Sidebar />
                  <div className="main-content">
                    <Header />
                    <Users />
                  </div>
                </div>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/orders" 
            element={
              <ProtectedRoute>
                <div className="app">
                  <Sidebar />
                  <div className="main-content">
                    <Header />
                    <Orders />
                  </div>
                </div>
              </ProtectedRoute>
            } 
          />
          <Route path="*" element={<Navigate to="/admin" />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;