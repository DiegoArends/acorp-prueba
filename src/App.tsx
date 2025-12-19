import React from 'react';
import './App.scss';
import Header from './components/Header';
import Hero from './components/Hero';

import OurHistory from './components/OurHistory';
import MenuSection from './components/MenuSection';
import Testimonials from './components/Testimonials';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <OurHistory />
      <MenuSection />
      <Testimonials />
      <CallToAction />
      <Footer />
    </div>
  );
}

export default App;