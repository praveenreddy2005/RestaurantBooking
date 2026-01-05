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
        Dine Elegantly
      </Link>
      
      <div className="nav-links">
        <Link to="/">Home</Link>
        
        {!user ? (
          <>
            <Link to="/login">Sign In</Link>
            <Link to="/register">Join Us</Link>
          </>
        ) : (
          <>
            <Link to="/book">Reserve</Link>
            <Link to="/my-bookings">My Bookings</Link>
            <button onClick={handleLogout} className="logout-btn">
              Sign Out
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
