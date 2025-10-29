import React from 'react';
import HeroFoto from '../assets/img/hero.png';

const Hero = () => {
  return (
    <section class="hero">
      <div class="container hero-content">
        <div class="hero-text">
          <h1>Get your finances right</h1>
          <p>
            Get your finances right with Accountancy Cloud. We deliver the best
            accounting, R&D credits and CFO services for ambitious businesses
            who want to grow.
          </p>
          <button class="talk-btn">Talk to us</button>
        </div>
        <div class="hero-image">
          <img src={HeroFoto} alt="Dashboard" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
