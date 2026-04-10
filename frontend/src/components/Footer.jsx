import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* BRAND */}
        <div className="footer-box">
          <h3>TourDen</h3>
          <p>Explore the world with us 🌍</p>

          <div className="social-icons">
            <span>🌐</span>
            <span>📸</span>
            <span>🐦</span>
          </div>
        </div>

        {/* LINKS */}
        <div className="footer-box">
          <h4>Quick Links</h4>
          <a href="#">Home</a>
          <a href="#">Destinations</a>
          <a href="#">Packages</a>
          <a href="#">Contact</a>
        </div>

        {/* CONTACT */}
        <div className="footer-box">
          <h4>Contact</h4>
          <p>📞 +91 9876543210</p>
          <p>📧 info@tourden.com</p>
          <p>📍 India</p>
        </div>

        {/* NEWSLETTER */}
        <div className="footer-box">
          <h4>Subscribe</h4>
          <div className="footer-subscribe">
            <input type="email" placeholder="Your Email" />
            <button>→</button>
          </div>
        </div>

      </div>

      <p className="footer-bottom">
        © 2026 TourDen | All Rights Reserved
      </p>
    </footer>
  );
};

export default Footer;