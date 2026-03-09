import React, { useState } from "react";
import "./Navbar.css";

import logo from "../assets/mobi-logo.svg";
import flagDE from "../assets/flag-de.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="navbar">
        <div className="navbar-left">
          <img src={logo} alt="Mobiteam Logo" className="logo" />
        </div>

        <div className="navbar-right">
          <button className="lang-btn">
            <img src={flagDE} alt="German Flag" />
          </button>
          <button className="quote-btn">Get a Quote</button>
          <div className="hamburger" onClick={() => setIsOpen(true)}>
            <span></span>
            <span></span>
          </div>
        </div>
      </nav>


      <div className={`sidebar ${isOpen ? "open" : ""}`}>
        <div className="sidebar-header">
          <button className="close-btn" onClick={() => setIsOpen(false)}>✖</button>
        </div>

        <div className="sidebar-content">
     
          <div className="sidebar-left">
            <img src={logo} alt="Mobiteam Logo" className="sidebar-logo" />

            <div className="contact-info">
              <span className="heading">Headquarter</span>
              <p>Mobiteam GmbH</p>
              <p>Rheinsberger Straße 76/77</p>
              <p>10115 Berlin, Germany</p>
            </div>

            <div className="social-icons">
              <span className="head">Follow Us</span>
              <div className="social-links">
                <a href="https://www.instagram.com/mobiteam.de/" target="_blank" rel="noopener noreferrer">
                  <img  alt="Instagram" />
                </a>
                <a href="https://www.linkedin.com/company/mobiteam99/" target="_blank" rel="noopener noreferrer">
                  <img  alt="LinkedIn" />
                </a>
                <a href="https://www.facebook.com/Mobiteam.de/" target="_blank" rel="noopener noreferrer">
                  <img  alt="Facebook" />
                </a>
                <a href="https://twitter.com/MobiteamDE/" target="_blank" rel="noopener noreferrer">
                  <img  alt="X" />
                </a>
                <h5>Have Question?</h5>
              </div>
            </div>

            <button className="contact-btn">Contact Us</button>
            <div className="language-switch">en / de</div>
          </div>

          <div className="sidebar-right">
            <ul className="nav-links">
              <li><a href="https://mobiteam.de/en/about-us/">About Us</a></li>
              <li><a href="https://mobiteam.de/en/services/">Services</a></li>
              <li><a href="https://mobiteam.de/en/online-marketing/">Online Marketing</a></li>
              <li><a href="https://mobiteam.de/en/work-process/">Work process</a></li>
              <li><a href="https://mobiteam.de/en/portfolio/">Portfolio</a></li>
              <li><a href="https://mobiteam.de/en/blog/">Blog</a></li>
              <li><a href="https://mobiteam.de/en/testimonials/">Testimonials</a></li>
            </ul>

            <button className="quote-btn sidebar-quote">Get a Quote</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;