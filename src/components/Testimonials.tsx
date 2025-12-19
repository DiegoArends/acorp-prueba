import React from 'react';
import './Testimonials.scss';

const Testimonials: React.FC = () => {
  return (
    <section className="testimonials-section">
      <h2 className="section-title">OUR CLIENTS THINK</h2>
      <p className="section-subtitle">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        Sed do eiusmod tempor incididunt ut aliquip ex ea commodo consequat.
      </p>
      <div className="testimonials-cards-container">
        <div className="testimonial-card">
          <img src="/src/assets/client-1.png" alt="Client 1" className="client-photo" />
          <p className="testimonial-text">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          <div className="rating">
            <span className="star">&#9733;</span>
            <span className="star">&#9733;</span>
            <span className="star">&#9733;</span>
            <span className="star">&#9733;</span>
            <span className="star">&#9733;</span>
          </div>
        </div>
        <div className="testimonial-card">
          <img src="/src/assets/client-2.png" alt="Client 2" className="client-photo" />
          <p className="testimonial-text">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          <div className="rating">
            <span className="star">&#9733;</span>
            <span className="star">&#9733;</span>
            <span className="star">&#9733;</span>
            <span className="star">&#9733;</span>
            <span className="star">&#9733;</span>
          </div>
        </div>
        <div className="testimonial-card">
          <img src="/src/assets/client-3.png" alt="Client 3" className="client-photo" />
          <p className="testimonial-text">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          <div className="rating">
            <span className="star">&#9733;</span>
            <span className="star">&#9733;</span>
            <span className="star">&#9733;</span>
            <span className="star">&#9733;</span>
            <span className="star">&#9733;</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;