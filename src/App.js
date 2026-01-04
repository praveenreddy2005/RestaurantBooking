import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import BookTable from './pages/BookTable';
import MyBookings from './pages/MyBookings';
import AdminDashboard from './components/AdminDashboard';
import Footer from "./components/Footer";

export default function App() {
  const [user, setUser] = useState(null);

  // Check token on load
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setUser({ token });
    }
  }, []);

  return (
    <BrowserRouter>
      <Navbar user={user} setUser={setUser} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/register" element={<Register />} />

        {/* Protected routes */}
        <Route 
          path="/book" 
          element={user ? <BookTable /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/my-bookings" 
          element={user ? <MyBookings /> : <Navigate to="/login" />} 
        />

        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>

      {/* ✅ FOOTER MUST BE HERE */}
      <Footer />
    </BrowserRouter>
  );
}
