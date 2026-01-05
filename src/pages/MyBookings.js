import React from 'react';
import BookingList from '../components/BookingList';

export default function MyBookings() {
  return (
    <div className="my-bookings-page">
      <header className="page-header">
        <h1>Your Reservations</h1>
        <p>Manage and track all your dining reservations</p>
      </header>
      <BookingList />
    </div>
  );
}
