import React from 'react';
import ProductCard from './ProductCard';
import './MainContent.css';

const MainContent = () => {
  const handleAddToCart = (productName) => {
    console.log(`${productName} added to cart!`);
    // Add your cart logic here
  };

  const stats = [
    { label: 'Total Products Counter', value: '3', icon: '📦', color: '#3b82f6' },
    // { label: 'Total Sales', value: '$509.97', icon: '💰', color: '#10b981' },
    // { label: 'Active Users', value: '1,234', icon: '👥', color: '#f59e0b' },
    // { label: 'Pending Orders', value: '12', icon: '🚚', color: '#ef4444' }
  ];

  return (
    <main className="main-content">
      <div className="content-header">
        <h2 className="content-title">Main Contents</h2>
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-icon" style={{ backgroundColor: `${stat.color}20`, color: stat.color }}>
              {stat.icon}
            </div>
            <div className="stat-details">
              <p className="stat-label">{stat.label}</p>
              <p className="stat-value">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="content-header">
        <h2 className="content-title">Featured Products</h2>
      </div>
<div style={{ 
      display: 'flex', 
      gap: '20px', 
      padding: '40px',
      flexWrap: 'wrap',
      justifyContent: 'center',
      
      backgroundColor: '#f9fafb'
    }}>
      <ProductCard
        image="https://plus.unsplash.com/premium_photo-1673967831980-1d377baaded2?ixlib=rb-4.1.0&amp;ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&amp"
        name="1 X Meow Meow"
        price="888.99"
        description="Feed Me, Buy Me."
        onAddToCart={handleAddToCart}
      />
      
      <ProductCard
        image="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
        name="Stupid Watch"
        price="249.99"
        description="Dont buy please get lost."
        onAddToCart={handleAddToCart}
      />
      
      <ProductCard
        image="https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500"
        name="Pervert Glasses"
        price="1159.99"
        description="Hide your eyes from preys."
        onAddToCart={handleAddToCart}
      />
    </div>
    </main>
  );
};

export default MainContent;