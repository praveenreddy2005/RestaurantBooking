import React from 'react';
import BookingList from '../components/BookingList';

export default function MyBookings() {
  return (
    <div className="my-bookings-page">
      <header className="page-header">
        <h1>📋 My Bookings</h1>
        <p>Manage your reservations</p>
      </header>
      <BookingList />
    </div>
  );
}
