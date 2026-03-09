import React from 'react';
import './Footer.css'; // You can style it separately

const Footer = () => {
  return (
    <footer className="footer">
      <div className="quote">
        <p>"Whether you think you can, or think you can't, you're right."</p>
      </div>

      <div className="footer-sections">
        <div className="section">
          <h3>HEADQUARTER</h3>
          <p>Mobiteam GmbH</p>
          <p>Rheinsberger Straße 76/77</p>
          <p>10115 Berlin, Germany</p>
        </div>

        <div className="section">
          <h3>DISCOVER MORE</h3>
          <ul>
            {[
              'About Us', 'Services', 'Portfolio', 'Work process', 'Careers',
              'Testimonials', 'Blog', 'Contact', 'Advertorial', 'Online Marketing'
            ].map((item, index) => (
              <li key={index}><a href="#">{item}</a></li>
            ))}
          </ul>
        </div>

        <div className="section">
          <h3>SOCIAL</h3>
          <div className="social-icons">
            <a href="#"><i className="fab fa-instagram"></i></a>
            <a href="#"><i className="fab fa-linkedin-in"></i></a>
            <a href="#"><i className="fab fa-facebook-f"></i></a>
            <a href="#"><i className="fab fa-twitter"></i></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <a href="#">Impressum</a>
        <p>© Mobiteam 2026. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;