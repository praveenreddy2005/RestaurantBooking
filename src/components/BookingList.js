// import React, { useState, useEffect } from 'react';
// import { bookingAPI } from '../services/api';

// export default function BookingList() {
//   const [bookings, setBookings] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [message, setMessage] = useState('');

//   const fetchBookings = async () => {
//     try {
//       const { data } = await bookingAPI.myBookings();
//       setBookings(data);
//       setLoading(false);
//     } catch (error) {
//       setMessage('Error loading bookings');
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchBookings();
//   }, []);

//   const handleCancel = async (id) => {
//     if (!window.confirm('Cancel this booking?')) return;
    
//     try {
//       await bookingAPI.cancel(id);
//       setMessage('✅ Booking cancelled successfully!');
//       fetchBookings(); // Refresh list
//     } catch (error) {
//       setMessage('Error cancelling booking');
//     }
//   };

//   if (loading) {
//     return <div className="my-bookings">⏳ Loading your bookings...</div>;
//   }

//   return (
//     <div className="my-bookings">
//       <h2>📋 My Bookings ({bookings.length})</h2>
      
//       {message && (
//         <div className={`alert ${message.includes('✅') ? 'success' : 'error'}`}>
//           {message}
//         </div>
//       )}

//       {bookings.length === 0 ? (
//         <div className="no-bookings">
//           <p>No bookings yet. <a href="/book">Book now!</a></p>
//         </div>
//       ) : (
//         <div className="booking-list">
//           {bookings.map((booking) => (
//             <div key={booking.id} className="booking-card">
//               <div className="booking-header">
//                 <h3>{booking.table_name}</h3>
//                 <span className={`status status-${booking.status}`}>
//                   {booking.status.toUpperCase()}
//                 </span>
//               </div>
              
//               <div className="booking-details">
//                 <p>📅 {new Date(booking.booking_date).toLocaleDateString('en-IN')}</p>
//                 <p>🕒 {booking.booking_time}</p>
//                 <p>👥 {booking.guests} / {booking.capacity} guests</p>
//                 <p className="created">Created: {new Date(booking.created_at).toLocaleString()}</p>
//               </div>
              
//               <button 
//                 onClick={() => handleCancel(booking.id)}
//                 className="cancel-btn"
//               >
//                 ❌ Cancel Booking
//               </button>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

import React, { useState, useEffect } from "react";
import { bookingAPI } from "../services/api";
import axios from "axios";

export default function BookingList() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");

  const fetchBookings = async () => {
    try {
      const { data } = await bookingAPI.myBookings();
      setBookings(data);
      setLoading(false);
    } catch (error) {
      setMessage("❌ Error loading bookings");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  // ❌ Cancel booking
  const handleCancel = async (id) => {
    if (!window.confirm("Cancel this booking?")) return;

    try {
      await bookingAPI.cancel(id);
      setMessage("✅ Booking cancelled successfully!");
      fetchBookings();
    } catch (error) {
      setMessage("❌ Error cancelling booking");
    }
  };

  // 💳 Pay ₹25
  const handlePayment = async (bookingId) => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/payments/create",
        { booking_id: bookingId },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage(`✅ Payment successful (₹${res.data.amount})`);
      fetchBookings();
    } catch (error) {
      setMessage("❌ Payment failed");
    }
  };

  if (loading) {
    return <div className="my-bookings">⏳ Loading your bookings...</div>;
  }

  return (
    <div className="my-bookings">
      <h2>📋 My Bookings ({bookings.length})</h2>

      {message && (
        <div className={`alert ${message.includes("✅") ? "success" : "error"}`}>
          {message}
        </div>
      )}

      {bookings.length === 0 ? (
        <p>No bookings yet. <a href="/book">Book now!</a></p>
      ) : (
        <div className="booking-list">
          {bookings.map((booking) => (
            <div key={booking.id} className="booking-card">
              <h3>{booking.table_name}</h3>

              <p>📅 {new Date(booking.booking_date).toLocaleDateString("en-IN")}</p>
              <p>🕒 {booking.booking_time}</p>
              <p>👥 {booking.guests} / {booking.capacity} guests</p>

              {/* PAYMENT STATUS */}
              <p>
                💳 Payment:
                <strong
                  style={{
                    color:
                      booking.payment_status === "paid" ? "green" : "orange",
                    marginLeft: "6px",
                  }}
                >
                  {booking.payment_status || "pending"}
                </strong>
              </p>

              {/* PAY BUTTON */}
              {booking.payment_status !== "paid" && (
                <button
                  className="pay-btn"
                  onClick={() => handlePayment(booking.id)}
                >
                  💰 Pay ₹25
                </button>
              )}

              {/* CANCEL BUTTON */}
              {booking.status !== "cancelled" && (
                <button
                  className="cancel-btn"
                  onClick={() => handleCancel(booking.id)}
                >
                  ❌ Cancel Booking
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
