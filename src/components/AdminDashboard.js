import React, { useState, useEffect } from 'react';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalBookings: 0,
    todayBookings: 0,
    pendingBookings: 0
  });
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock admin data (add real API later)
    setStats({
      totalBookings: 15,
      todayBookings: 3,
      pendingBookings: 5
    });
    setBookings([
      { id: 1, table: 'Table 1', user: 'John Doe', date: '2026-01-10', time: '19:00', status: 'pending' },
      { id: 2, table: 'Table 2', user: 'Jane Smith', date: '2026-01-11', time: '20:30', status: 'confirmed' }
    ]);
    setLoading(false);
  }, []);

  if (loading) return <div className="admin-dashboard">Loading dashboard...</div>;

  return (
    <div className="admin-dashboard">
      <h1>👨‍💼 Admin Dashboard</h1>
      
      <div className="stats-grid">
        <div className="stat-card">
          <h3>{stats.totalBookings}</h3>
          <p>Total Bookings</p>
        </div>
        <div className="stat-card">
          <h3>{stats.todayBookings}</h3>
          <p>Today</p>
        </div>
        <div className="stat-card warning">
          <h3>{stats.pendingBookings}</h3>
          <p>Pending</p>
        </div>
      </div>

      <div className="admin-bookings">
        <h2>Recent Bookings</h2>
        <div className="booking-table">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Table</th>
                <th>User</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking.id}>
                  <td>{booking.id}</td>
                  <td>{booking.table}</td>
                  <td>{booking.user}</td>
                  <td>{booking.date}</td>
                  <td>{booking.time}</td>
                  <td>
                    <span className={`status status-${booking.status}`}>
                      {booking.status}
                    </span>
                  </td>
                  <td>
                    <button className="btn-small confirm">Confirm</button>
                    <button className="btn-small delete">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
