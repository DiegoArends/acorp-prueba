import React, { useRef, useState, useEffect } from 'react';
import './MenuSection.scss';

const MenuSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const scrollAmount = 340;

  const checkScroll = () => {
    const el = containerRef.current;
    if (el) {
      setCanScrollLeft(el.scrollLeft > 0);
      setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth);
    }
  };

  const scrollLeft = () => {
    if (containerRef.current) {
      containerRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (containerRef.current) {
      containerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    checkScroll();
    const el = containerRef.current;
    if (el) {
      el.addEventListener('scroll', checkScroll);
      window.addEventListener('resize', checkScroll);
    }
    return () => {
      if (el) el.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, []);

  return (
    <section className="menu-section">
      <div className="menu-header">
        <div className="menu-text">
          <h2>WHAT'S ON THE MENU?</h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et ea commodo consequat.
          </p>
        </div>
        <div className="menu-button-block">
          <p className="get-our-services">Get our services</p>
          <button className="watch-all-menu-button">WATCH ALL MENU</button>
        </div>
      </div>

      <div className="menu-carousel">
        {canScrollLeft && (
          <button className="arrow-button left" onClick={scrollLeft}>
            &lt;
          </button>
        )}

        <div className="menu-cards-container" ref={containerRef}>
          <div className="menu-card">
            <img src="/src/assets/menu-item-1.jpg" alt="Menu Item 1" />
            <p className="special-of-the-day">SPECIAL OF THE DAY</p>
            <p className="click-for-more">Click for more</p>
            <button className="see-button">SEE</button>
          </div>
          <div className="menu-card">
            <img src="/src/assets/menu-2.jpg" alt="Menu Item 2" />
            <p className="special-of-the-day">SPECIAL OF THE DAY</p>
            <p className="click-for-more">Click for more</p>
            <button className="see-button">SEE</button>
          </div>
          <div className="menu-card">
            <img src="/src/assets/menu-3.jpg" alt="Menu Item 3" />
            <p className="special-of-the-day">SPECIAL OF THE DAY</p>
            <p className="click-for-more">Click for more</p>
            <button className="see-button">SEE</button>
          </div>
          <div className="menu-card">
            <img src="/src/assets/menu-4.png" alt="Menu Item 4" />
            <p className="special-of-the-day">SPECIAL OF THE DAY</p>
            <p className="click-for-more">Click for more</p>
            <button className="see-button">SEE</button>
          </div>
        </div>

        {canScrollRight && (
          <button className="arrow-button right" onClick={scrollRight}>
            &gt;
          </button>
        )}
      </div>
    </section>
  );
};

export default MenuSection;
