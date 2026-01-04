import React from 'react';
import BookingForm from '../components/BookingForm';

export default function BookTable() {
  return (
    <div className="book-table-page">
      <header className="page-header">
        <h1>📅 Book a Table</h1>
        <p>Select your preferred table and time</p>
      </header>
      <BookingForm />
    </div>
  );
}
