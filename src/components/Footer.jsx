import React from 'react';
import Acca from '../assets/img/acca.png';
const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-top">
          <div className="footer-col">
            <h3>Here’s all rewards</h3>
            <ul>
              <li>Flexible Finance Tracking</li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>What we do</h3>
            <ul>
              <li>Finance Teams</li>
              <li>Tax & Credits</li>
              <li>R&D Tax Services</li>
              <li>Software Integration</li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>Who we help</h3>
            <ul>
              <li>Startups</li>
              <li>Scaling Businesses</li>
              <li>High Growth</li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>Resources</h3>
            <ul>
              <li>Case Studies</li>
              <li>Guides</li>
              <li>Blogs</li>
              <li>Podcasts</li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>Company</h3>
            <ul>
              <li>About Us</li>
              <li>Careers</li>
              <li>Contact Us</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>
            © Accountancy Cloud 2024 &nbsp; | &nbsp; Privacy Policy & Cookies
            &nbsp; | &nbsp; Terms of Service
          </p>
          <div className="acca-logo">
            <img src={Acca} alt="ACCA" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
