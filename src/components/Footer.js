import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* BRAND */}
        <div className="footer-section">
          <h3>Dine Elegantly</h3>
          <p>
            Experience seamless table reservations at premium dining destinations. 
            Real-time booking, instant confirmations, and unforgettable meals.
          </p>
        </div>

        {/* LINKS */}
        <div className="footer-section">
          <h3>Navigation</h3>
          <Link to="/">Home</Link>
          <Link to="/book">Reserve Table</Link>
          <Link to="/my-bookings">My Reservations</Link>
          <Link to="/login">Sign In</Link>
        </div>

        {/* CONTACT */}
        <div className="footer-section">
          <h3>Get in Touch</h3>
          <Link to="#">📍 Visit Us</Link>
          <Link to="#">📞 +91 98765 43210</Link>
          <Link to="#">📧 hello@dineelegantly.com</Link>
          <Link to="#">⏰ Open Daily</Link>
        </div>

        {/* SOCIAL */}
        <div className="footer-section">
          <h3>Connect</h3>
          <div className="footer-social">
            <a href="#" title="Facebook">f</a>
            <a href="#" title="Instagram">📷</a>
            <a href="#" title="Twitter">𝕏</a>
            <a href="#" title="LinkedIn">in</a>
          </div>
          <p style={{marginTop: "1rem", fontSize: "0.9rem"}}>
            Follow us for exclusive dining deals and reservations.
          </p>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Dine Elegantly. Crafted with care for culinary excellence.
      </div>
    </footer>
  );
}
