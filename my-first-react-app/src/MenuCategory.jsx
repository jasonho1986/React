import React from 'react';
import MenuItem from './MenuItem';

const MenuCategory = ({ title, items }) => {
  return (
    <section className="menu-section">
      <h3 className="category-title">{title}</h3>
      
      <div className="menu-items-grid">
        {items.map(item => (
          <MenuItem key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
};

export default MenuCategory;