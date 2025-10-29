import React from 'react';
import Frienti from '../assets/img/frienti.png';
import Doq from '../assets/img/doq.png';
import Feel from '../assets/img/feel.png';
import Manyone from '../assets/img/manyone.png';
import Olio from '../assets/img/olio.png';
import Bufer from '../assets/img/bifer.png';
import Beam from '../assets/img/beam.png';
import Fuel from '../assets/img/fuel.png';
import Chaser from '../assets/img/chaser.png';

const Trsusted = () => {
  return (
    <section className="trusted">
      <div className="container trusted-content">
        <p>Join 200+ amazing companies</p>
        <div className="logos">
          <img src={Frienti} alt="" />
          <img src={Doq} alt="" />
          <img src={Feel} alt="" />
          <img src={Manyone} alt="" />
          <img src={Olio} alt="" />
          <img src={Bufer} alt="" />
          <img src={Beam} alt="" />
          <img src={Fuel} alt="" />
          <img src={Chaser} alt="" />
        </div>
      </div>
    </section>
  );
};

export default Trsusted;
