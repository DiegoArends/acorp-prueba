import React from 'react';
import './CallToAction.scss';

const CallToAction: React.FC = () => {
  return (
    <section className="call-to-action-section">
      <p className="intro-text">Come to our restaurant!</p>
      <h2>WORLD'S BEST PASTA!</h2>
      <p className="waiting-text">is waiting for you</p>
      <button className="maps-location-button">MAPS LOCATION</button>
    </section>
  );
};

export default CallToAction;