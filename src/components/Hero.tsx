import React from 'react';
import './Hero.scss';

const Hero: React.FC = () => {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <p className="get-our-services">Get our services</p>
        <h2>WORLD'S </h2>
        <h2>BEST PASTA!</h2>
        <p className="click-for-more">Click for more</p>
      </div>
      <div className='flecha'> 
        <img src="/src/assets/flecha.png" alt="flecha" />
        </div>
      <div className="hero-image-top">
        {/* Imagen superior del hero */}
        <img src="/src/assets/hero-top.png" alt="Pasta dish" />
      </div>
      <div className="hero-image-bottom">
        {/* Imagen inferior del hero */}
        <div className="image-overlay-text">
          
          <button className="click-button">CLICK!</button>
        </div>
      </div>
    </section>
  );
};

export default Hero;