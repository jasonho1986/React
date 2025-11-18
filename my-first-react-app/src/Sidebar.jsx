import React, { useState } from 'react';
import './Sidebar.css';

const Sidebar = () => {
  const [activeItem, setActiveItem] = useState('products');

  const menuItems = [
    { id: 'dashboard', label: 'About', icon: '📊' },
    { id: 'products', label: 'My Products', icon: '🛍️' },
    { id: 'orders', label: 'More Kittens', icon: '📦' },
    // { id: 'customers', label: 'Customers', icon: '👥' },
    // { id: 'analytics', label: 'Analytics', icon: '📈' },
    // { id: 'settings', label: 'Settings', icon: '⚙️' }
  ];

  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        <ul className="sidebar-menu">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                className={`sidebar-item ${activeItem === item.id ? 'active' : ''}`}
                onClick={() => setActiveItem(item.id)}
              >
                <span className="sidebar-icon">{item.icon}</span>
                <span className="sidebar-label">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;