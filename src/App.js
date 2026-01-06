import React, { useState, useEffect } from "react";
import { HashRouter, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import BookTable from "./pages/BookTable";
import MyBookings from "./pages/MyBookings";
import AdminDashboard from "./components/AdminDashboard";

export default function App() {
  const [user, setUser] = useState(null);

  // Check login token on app load
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setUser({ token });
    }
  }, []);

  return (
    <HashRouter>
      {/* NAVBAR */}
      <Navbar user={user} setUser={setUser} />

      {/* ROUTES */}
      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/login"
          element={<Login setUser={setUser} />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        {/* PROTECTED ROUTES */}
        <Route
          path="/book"
          element={user ? <BookTable /> : <Navigate to="/login" />}
        />

        <Route
          path="/my-bookings"
          element={user ? <MyBookings /> : <Navigate to="/login" />}
        />

        <Route
          path="/admin"
          element={user ? <AdminDashboard /> : <Navigate to="/login" />}
        />
      </Routes>

      {/* FOOTER */}
      <Footer />
    </HashRouter>
  );
}
