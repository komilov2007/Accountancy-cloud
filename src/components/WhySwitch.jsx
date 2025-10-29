import React from 'react';
import whyone from '../assets/img/why1.png';
import whytwo from '../assets/img/why2.png';
import whythree from '../assets/img/why3.png';

const WhySwitch = () => {
  return (
    <section className="why-switch">
      <div className="container">
        <h2>Why Switch?</h2>
        <div className="cards">
          <div className="card">
            <img src={whyone} alt="Software" />
            <h3>Powerful software</h3>
            <p>
              Included in our service, each customer gets access to intuitive
              financial dashboard and real-time management reports.
            </p>
          </div>
          <div className="card">
            <img src={whytwo} alt="Track" />
            <h3>Track cashflow</h3>
            <p>
              Stay on top of your working capital, detect risks early and get
              access to expert advice so your business is performing at its
              best.
            </p>
          </div>
          <div className="card">
            <img src={whythree} alt="Support" />
            <h3>Award winning support</h3>
            <p>
              Get paired with a financial expert who knows your business inside
              out. Receive real-time advice across all areas of CFO service.
            </p>
          </div>
        </div>
        <button className="discover-btn">Discover what we do</button>
      </div>
    </section>
  );
};

export default WhySwitch;
