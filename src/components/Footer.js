import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* BRAND */}
        <div className="footer-section">
          <h2>🍽️ Restaurant Booking</h2>
          <p>
            Book tables instantly with real-time availability.
            Simple, secure & fast reservations.
          </p>
        </div>

        {/* LINKS */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/book">Book Table</Link>
          <Link to="/my-bookings">My Bookings</Link>
          <Link to="/login">Login</Link>
        </div>

        {/* CONTACT */}
        <div className="footer-section">
          <h3>Contact</h3>
          <p>📍 Hyderabad, India</p>
          <p>📞 +91 98765 43210</p>
          <p>📧 support@restaurant.com</p>
        </div>

        {/* SOCIAL */}
        <div className="footer-section">
          <h3>Follow Us</h3>
          <div className="footer-social">
            <a href="#">🌐</a>
            <a href="#">📘</a>
            <a href="#">📸</a>
            <a href="#">🐦</a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Restaurant Booking System. All rights reserved.
      </div>
    </footer>
  );
}
