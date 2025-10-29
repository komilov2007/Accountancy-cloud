import React from 'react';

const Header = () => {
  return (
    <header className="header">
      <div className="container nav">
        <div className="logo">
          Accountancy <span>Cloud</span>
        </div>
        <nav>
          <ul>
            <li>
              <a href="#">Home</a>
            </li>
            <li>
              <a href="#">How it works</a>
            </li>
            <li>
              <a href="#">What we do</a>
            </li>
            <li>
              <a href="#">Who we help</a>
            </li>
            <li>
              <a href="#">Resources</a>
            </li>
          </ul>
        </nav>
        <div className="nav-buttons">
          <button className="login">Login</button>
          <button className="talk">Talk to an Expert</button>
        </div>
      </div>
    </header>
  );
};

export default Header;
