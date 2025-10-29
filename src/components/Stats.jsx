import React from 'react';
import Yetmush from '../assets/img/foiz.png';

const Stats = () => {
  return (
    <section class="stats">
      <div class="container stats-content">
        <img src={Yetmush} alt="" />
        <div class="stats-text">
          <h3>The best finance stack for entrepreneurs</h3>
          <p>
            70% of companies switch to us from their DIY or legacy system. Now,
            get your bookkeeping, tax, R&D and CFO problems solved. Compare our
            customer stats and find out why 9 out of 10 customers recommend us.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Stats;
