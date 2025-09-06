import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = () => {
  const location = useLocation();
  
  const menuItems = [
    { path: '/admin', icon: 'dashboard', label: 'Dashboard' },
    { path: '/admin/books', icon: 'book', label: 'Books' },
    { path: '/admin/users', icon: 'people', label: 'Users' },
    { path: '/admin/orders', icon: 'shopping_cart', label: 'Orders' },
  ];
  
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h3>NaZoBooks Admin</h3>
      </div>
      <ul className="sidebar-menu">
        {menuItems.map(item => (
          <li key={item.path} className={location.pathname === item.path ? 'active' : ''}>
            <Link to={item.path}>
              <span className="material-icons">{item.icon}</span>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;