import React from 'react';
import HubFoto from '../assets/img/hub.png';

const Hub = () => {
  return (
    <section class="ac-hub">
      <div className="container ac-hub-content">
        <div className="text">
          <h2>The AC Hub</h2>
          <p>
            Explore our dedicated online resources. We’ve got the tips, tricks
            and online accounting know-how for business success.
          </p>
          <button className="view-btn">View Hub</button>
        </div>
        <div className="image">
          <img src={HubFoto} alt="AC Hub" />
        </div>
      </div>
    </section>
  );
};

export default Hub;
