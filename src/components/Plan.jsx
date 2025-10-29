import React from 'react';
import plnOne from '../assets/img/pln1.png';
import plnTwo from '../assets/img/pln2.png';
import plnThree from '../assets/img/pln3.png';

const Plan = () => {
  return (
    <section className="plans">
      <div className="container">
        <h2>Plans built for growth</h2>
        <div className="plan-list">
          <div className="plan">
            <img src={plnOne} alt="Early stage startup" />
            <h3>Early stage startup</h3>
            <p>
              Launch your company quickly and keep your accounting simple. Get
              your finances right from day one.
            </p>
          </div>

          <div className="plan">
            <img src={plnTwo} alt="Scale up" />
            <h3>Scale up</h3>
            <p>
              Grow faster with expert advice, better financial insights, and
              tailored CFO support.
            </p>
          </div>

          <div className="plan">
            <img src={plnThree} alt="High growth" />
            <h3>High growth</h3>
            <p>
              Get full control with a CFO-level strategy and reporting system to
              reach your goals faster.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Plan;
