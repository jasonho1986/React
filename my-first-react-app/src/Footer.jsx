import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <p className="footer-copyright">
            © {currentYear} Created by: Jason. 15/10/2025 - 11:49 pm.
          </p>
        </div>
        
        <div className="footer-section">
          <nav className="footer-links">
            <a href="#privacy" className="footer-link">Home</a>
            <a href="#terms" className="footer-link">More Products</a>
            <a href="#contact" className="footer-link">More Kittens</a>
            <a href="#help" className="footer-link">About</a>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
