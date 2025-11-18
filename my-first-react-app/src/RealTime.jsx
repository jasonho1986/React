import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import './RealTime.css'; // Assume you'll create a simple CSS file

// --- Mock Data for the Product List ---
const mockProducts = [
  { id: 1, name: 'Apple Watch Series 9', category: 'Wearables', price: 399 },
  { id: 2, name: 'Samsung Galaxy S23 Ultra', category: 'Phones', price: 1199 },
  { id: 3, name: 'Google Pixel 8 Pro', category: 'Phones', price: 999 },
  { id: 4, name: 'Bose QuietComfort Headphones', category: 'Audio', price: 349 },
  { id: 5, name: 'Fitbit Charge 6', category: 'Wearables', price: 159 },
  { id: 6, name: 'Sony WF-1000XM5 Earbuds', category: 'Audio', price: 299 },
];

const categories = ['All', ...new Set(mockProducts.map(p => p.category))];

/**
 * Main component for the Real-time Search Filter exercise.
 */
const RealTime = () => {
  // --- State Management ---
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [favorites, setFavorites] = useState(() => {
    // Initialize favorites from localStorage or an empty array
    const savedFavorites = localStorage.getItem('productFavorites');
    return savedFavorites ? JSON.parse(savedFavorites) : [];
  });

  // --- Refs for DOM interaction ---
  const searchInputRef = useRef(null);

  // --- Persistence Effect for Favorites ---
  useEffect(() => {
    localStorage.setItem('productFavorites', JSON.stringify(favorites));
  }, [favorites]);

  // --- Filtering Logic (Memoized for performance) ---
  const filteredProducts = useMemo(() => {
    let results = mockProducts;

    // 1. Category Filter
    if (selectedCategory !== 'All') {
      results = results.filter(product => product.category === selectedCategory);
    }

    // 2. Search Term Filter (real-time filtering)
    if (searchTerm) {
      const lowerCaseSearch = searchTerm.toLowerCase();
      results = results.filter(
        product =>
          product.name.toLowerCase().includes(lowerCaseSearch) ||
          product.category.toLowerCase().includes(lowerCaseSearch)
      );
    }

    return results;
  }, [searchTerm, selectedCategory]);

  // --- Event Handlers ---

  /**
   * Handles changes in the search input field.
   * @param {object} e - The change event.
   */
  const handleSearchChange = useCallback((e) => {
    setSearchTerm(e.target.value);
  }, []);

  /**
   * Toggles an item's favorite status.
   * @param {number} productId - The ID of the product.
   */
  const toggleFavorite = useCallback((productId) => {
    setFavorites(prevFavorites => {
      if (prevFavorites.includes(productId)) {
        // Remove from favorites
        return prevFavorites.filter(id => id !== productId);
      } else {
        // Add to favorites
        return [...prevFavorites, productId];
      }
    });
  }, []);

  /**
   * Handles keyboard events (Escape and Enter).
   * @param {object} e - The keyboard event.
   */
  const handleKeyDown = useCallback((e) => {
    // Requirement: Clear search on Escape key
    if (e.key === 'Escape') {
      setSearchTerm('');
      // Optionally focus the input after clearing
      searchInputRef.current?.focus(); 
    }

    // Requirement: Enter key to select first result (add to favorites)
    if (e.key === 'Enter' && filteredProducts.length > 0) {
      const firstProductId = filteredProducts[0].id;
      // Prevent form submission if the search input was part of a form
      e.preventDefault(); 
      toggleFavorite(firstProductId);
    }
  }, [filteredProducts, toggleFavorite]);

  // --- Rendering ---
  return (
    <div className="real-time-filter">
      <h2>Real Time Product Search Filter 🛍️</h2>
      
      {/* --- Search and Category Controls --- */}
      <div className="controls">
        {/* Requirement: Search input with real-time filtering & Clear search on Escape key */}
        <input
          ref={searchInputRef}
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={handleSearchChange}
          onKeyDown={handleKeyDown}
          className="search-input"
          aria-label="Product search"
        />

        {/* Requirement: Category filter dropdown */}
        <select
          value={selectedCategory}
          onChange={e => setSelectedCategory(e.target.value)}
          className="category-select"
          aria-label="Filter by category"
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <hr />

      {/* --- Product List --- */}
      <ul className="product-list">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product, index) => {
            const isFavorite = favorites.includes(product.id);
            const isFirstResult = index === 0 && searchTerm; // Highlight first result when searching

            return (
              <li 
                key={product.id} 
                className={`product-item ${isFavorite ? 'favorite' : ''} ${isFirstResult ? 'first-result' : ''}`}
              >
                <div className="product-info">
                  <span className="product-name">{product.name}</span>
                  <span className="product-category">({product.category})</span>
                  <span className="product-price">RM{product.price}</span>
                </div>
                
                {/* Requirement: Click to add items to favorites */}
                <button 
                  onClick={() => toggleFavorite(product.id)}
                  className="favorite-button"
                  aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                >
                  {isFavorite ? '❤️ Favorite' : '🤍 Add to Favs'}
                </button>
              </li>
            );
          })
        ) : (
          <li className="no-results">No products found matching your criteria.</li>
        )}
      </ul>
      
      <hr />
      <p className="summary">Showing {filteredProducts.length} of {mockProducts.length} total products. {favorites.length} items favorited.</p>
    </div>
  );
};

export default RealTime;