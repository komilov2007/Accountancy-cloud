import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';

import WhySwitch from './components/WhySwitch';
import Plan from './components/Plan';
import Trsusted from './components/Trusted';
import Hub from './components/Hub';
import Ready from './components/Ready';
import Footer from './components/Footer';

const App = () => {
  return (
    <div>
      <Header />
      <Hero />
      <Stats />
      <WhySwitch />
      <Plan />
      <Trsusted />
      <Hub />
      <Ready />
      <Footer />
    </div>
  );
};

export default App;
