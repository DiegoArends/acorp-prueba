import React from 'react';
import './Header.scss';

const Header: React.FC = () => {
  return (
    <header className="header-container">
      <div className="logo">
        <div className="logo-background">
          <img src="/src/assets/happy-kitchen-logo.png" alt="Happy Kitchen Logo" />
        </div>
        
      </div>

      <nav className="nav-menu">
        <ul>
          
          <li><a href="/">HOME</a></li>
          <li><a href="/menu">MENU</a></li>
          <li><a href="/about">ABOUT US</a></li>
          <li><a href="/blog">BLOG</a></li>
        </ul>
      </nav>

      <div className="header-actions">
        <button className="contact-button">CONTACT</button>
        <a href="#">
          <img src="/src/assets/hamburger-icon.svg" alt="Menu" className="hamburger-icon" />
        </a>
      </div>
    </header>
  );
};

export default Header;
