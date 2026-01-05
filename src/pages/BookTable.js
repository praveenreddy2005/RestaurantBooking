import React from 'react';
import BookingForm from '../components/BookingForm';

export default function BookTable() {
  return (
    <div className="book-table-page">
      <header className="page-header">
        <h1>Reserve Your Table</h1>
        <p>Choose your perfect dining spot for an unforgettable experience</p>
      </header>
      <BookingForm />
    </div>
  );
}
