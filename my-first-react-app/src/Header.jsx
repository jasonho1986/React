import React from 'react';
import './Header.css';

const Header = ({ userName }) => {
  return (
    <header className="header">
      <div className="header-content">
        <h1 className="header-title">HELLO, WELCOME TO MY FIRST MEOW MEOW PAGE!</h1>
        <div className="user-info">
          <span className="user-name">{userName}</span>
          <div className="user-avatar">
            {userName.charAt(0).toUpperCase()}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
