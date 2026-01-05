import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="home-hero">
      {/* HERO SECTION */}
      <div className="hero-content">
        <h1>Dine with Elegance</h1>
        <p className="hero-subtitle">
          Reserve your perfect table in moments. Premium dining experiences, seamlessly booked.
        </p>

        <div className="hero-buttons">
          <Link to="/book" className="btn primary">
            Reserve Now
          </Link>
          <Link to="/my-bookings" className="btn secondary">
            View Bookings
          </Link>
        </div>
      </div>

      {/* FEATURES */}
      <div className="features">
        <div className="feature-card">
          <span>⚡</span>
          <h3>Instant Booking</h3>
          <p>Real-time availability and instant confirmations at your fingertips</p>
        </div>

        <div className="feature-card">
          <span>🔐</span>
          <h3>Secure & Safe</h3>
          <p>Enterprise-grade security protects your reservations and payments</p>
        </div>

        <div className="feature-card">
          <span>📱</span>
          <h3>Seamless Experience</h3>
          <p>Fully responsive design that works flawlessly on any device</p>
        </div>
      </div>
    </div>
  );
}
