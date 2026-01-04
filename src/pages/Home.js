import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="home-hero">
      {/* HERO SECTION */}
      <div className="hero-content">
        <h1>Restaurant Table Booking</h1>
        <p className="hero-subtitle">
          Book your favorite table in seconds. Fast, secure & hassle-free.
        </p>

        <div className="hero-buttons">
          <Link to="/book" className="btn primary">
            🍽️ Book Table
          </Link>
          <Link to="/my-bookings" className="btn secondary">
            📄 My Bookings
          </Link>
        </div>
      </div>

      {/* FEATURES */}
      <div className="features">
        <div className="feature-card">
          ⚡
          <h3>Instant Booking</h3>
          <p>Real-time table availability</p>
        </div>

        <div className="feature-card">
          🔐
          <h3>Secure</h3>
          <p>JWT protected authentication</p>
        </div>

        <div className="feature-card">
          📱
          <h3>User Friendly</h3>
          <p>Works on all devices</p>
        </div>
      </div>
    </div>
  );
}
