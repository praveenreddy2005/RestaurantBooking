import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { bookingAPI } from '../services/api';

export default function BookingForm() {
  const [formData, setFormData] = useState({
    table_id: '',
    booking_date: '',
    booking_time: '',
    guests: ''
  });
  const [tables, setTables] = useState([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Available tables (mock - replace with API call later)
  useEffect(() => {
    setTables([
      { id: 1, name: 'Table 1 (Window)', capacity: 4 },
      { id: 2, name: 'Table 2 (Corner)', capacity: 2 },
      { id: 3, name: 'Table 3 (Center)', capacity: 6 },
      { id: 4, name: 'Table 4 (VIP)', capacity: 8 }
    ]);
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      await bookingAPI.create(formData);
      setMessage('✅ Booking created successfully! Redirecting...');
      setTimeout(() => navigate('/my-bookings'), 1500);
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Failed to create booking';
      setMessage(`❌ ${errorMsg}`);
    } finally {
      setLoading(false);
    }
  };

  // Today as minimum date
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="booking-form-container">
      <h2>Reserve Your Table</h2>
      
      {message && (
        <div className={`alert ${message.startsWith('✅') ? 'success' : 'error'}`}>
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="booking-form">
        {/* Table Selection */}
        <div className="form-group">
          <label>🍽️ Select Table</label>
          <select
            name="table_id"
            value={formData.table_id}
            onChange={handleChange}
            required
          >
            <option value="">Choose your perfect table...</option>
            {tables.map((table) => (
              <option key={table.id} value={table.id}>
                {table.name} • Capacity: {table.capacity} guests
              </option>
            ))}
          </select>
        </div>

        {/* Date */}
        <div className="form-group">
          <label>📅 Preferred Date</label>
          <input
            type="date"
            name="booking_date"
            min={today}
            value={formData.booking_date}
            onChange={handleChange}
            required
          />
        </div>

        {/* Time */}
        <div className="form-group">
          <label>🕒 Time</label>
          <input
            type="time"
            name="booking_time"
            value={formData.booking_time}
            onChange={handleChange}
            required
          />
        </div>

        {/* Guests */}
        <div className="form-group">
          <label>👥 Number of Guests</label>
          <input
            type="number"
            name="guests"
            placeholder="2"
            min="1"
            max="10"
            value={formData.guests}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" disabled={loading} className="submit-btn">
          {loading ? '⏳ Processing...' : '✨ Complete Reservation'}
        </button>
      </form>
    </div>
  );
}
