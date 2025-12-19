import React from 'react';
import './OurHistory.scss';

const OurHistory: React.FC = () => {
  return (
    <section className="our-history-section">
      <div className="section-header-wrapper">
        <h2 className="section-title">OUR HISTORY</h2>
      </div>
      <div className="history-content">
        <div className="text-content">
          <h3>LOREM IPSUM DOLOR SIT AMET</h3>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. 
            
          </p>
        </div>
        <div className="image-content">
          <img src="/src/assets/our-history.png" alt="Our History" />
        </div>
      </div>
    </section>
  );
};

export default OurHistory;