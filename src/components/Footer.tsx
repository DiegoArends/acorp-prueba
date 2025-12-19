import React from 'react';
import './Footer.scss';

const Footer: React.FC = () => {
  return (
    <footer className="footer-container">
  <div className="footer-content">
    <div className="footer-row">
      <div className="footer-left">
        <nav className="footer-nav">
          <ul>
            <li><a href="#">HOME</a></li>
            <li><a href="#">MENU</a></li>
            <li><a href="#">ABOUT</a></li>
            <li><a href="#">BLOG</a></li>
          </ul>
        </nav>
      </div>

      <div className="logo-footer">
        <img src="/src/assets/happy-kitchen-logo.png" alt="Happy Kitchen Logo" />
      </div>

      <div className="footer-right">
        <p className="our-socials">OUR SOCIALS</p>
        <div className="social-icons">
          <a href="#"><img src="/src/assets/instagram-icon.svg" alt="Instagram" /></a>
          <a href="#"><img src="/src/assets/facebook-icon.svg" alt="Facebook" /></a>
        </div>
        <button className="contact-button">CONTACT</button>
      </div>
    </div>
  </div>
</footer>

  
  );
};

export default Footer;