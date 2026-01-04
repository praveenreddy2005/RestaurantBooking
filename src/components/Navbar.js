import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar({ user, setUser }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    navigate('/');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        🍽️ Restaurant Booking
      </Link>
      
      <div className="nav-links">
        <Link to="/">🏠 Home</Link>
        
        {!user ? (
          <>
            <Link to="/login">🔐 Login</Link>
            <Link to="/register">📝 Register</Link>
          </>
        ) : (
          <>
            <Link to="/book">+ Book Table</Link>
            <Link to="/my-bookings">📋 My Bookings</Link>
            <button onClick={handleLogout} className="logout-btn">
              🚪 Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
