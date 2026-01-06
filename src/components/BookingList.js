// import React, { useState, useEffect } from "react";
// import { bookingAPI } from "../services/api";
// import axios from "axios";

// export default function BookingList() {
//   const [bookings, setBookings] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [message, setMessage] = useState("");

//   const token = localStorage.getItem("token");

//   const fetchBookings = async () => {
//     try {
//       const { data } = await bookingAPI.myBookings();
//       setBookings(data);
//       setLoading(false);
//     } catch (error) {
//       setMessage("❌ Error loading bookings");
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchBookings();
//   }, []);

//   const handleCancel = async (id) => {
//     if (!window.confirm("Are you sure you want to cancel this reservation?")) return;

//     try {
//       await bookingAPI.cancel(id);
//       setMessage("✅ Reservation cancelled successfully!");
//       fetchBookings();
//     } catch (error) {
//       setMessage("❌ Error cancelling reservation");
//     }
//   };

//   const handlePayment = async (bookingId) => {
//     try {
//       const res = await axios.post(
//         "http://localhost:5000/api/payments/create",
//         { booking_id: bookingId },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );

//       setMessage(`✅ Payment successful! Amount paid: ₹${res.data.amount}`);
//       fetchBookings();
//     } catch (error) {
//       setMessage("❌ Payment processing failed");
//     }
//   };

//   if (loading) {
//     return <div className="my-bookings-page"><p style={{textAlign: "center", padding: "2rem"}}>⏳ Loading your reservations...</p></div>;
//   }

//   return (
//     <div>
//       {message && (
//         <div className={`alert ${message.includes("✅") ? "success" : "error"}`} style={{maxWidth: "800px", margin: "0 auto 2.5rem"}}>
//           {message}
//         </div>
//       )}

//       {bookings.length === 0 ? (
//         <div style={{textAlign: "center", padding: "4rem 2rem", position: "relative", zIndex: 2}}>
//           <h2 style={{color: "#fff", marginBottom: "1rem", fontSize: "1.8rem"}}>No Reservations Yet</h2>
//           <p style={{color: "#d1d5db", fontSize: "1.1rem", marginBottom: "2rem"}}>
//             Start booking your perfect dining experience today
//           </p>
//           <a href="/book" className="btn primary" style={{display: "inline-block"}}>
//             Make a Reservation
//           </a>
//         </div>
//       ) : (
//         <div className="booking-list">
//           {bookings.map((booking) => (
//             <div key={booking.id} className="booking-card">
//               <h3>{booking.table_name}</h3>

//               <p>
//                 <strong>📅 Date:</strong> 
//                 {new Date(booking.booking_date).toLocaleDateString("en-IN", { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })}
//               </p>
//               <p>
//                 <strong>🕒 Time:</strong> 
//                 {booking.booking_time}
//               </p>
//               <p>
//                 <strong>👥 Guests:</strong> 
//                 {booking.guests} of {booking.capacity} seats
//               </p>

//               <div className="status" style={{display: "block", marginBottom: "1rem"}}>
//                 {booking.status === "cancelled" ? "❌ Cancelled" : "✓ Confirmed"}
//               </div>

//               <div className="payment-status">
//                 <strong style={{color: var(--text-dark)}}>💳 Payment</strong>
//                 <span className={booking.payment_status === "paid" ? "payment-paid" : "payment-pending"}>
//                   {booking.payment_status === "paid" ? "✓ Paid (₹25)" : "◆ Pending (₹25)"}
//                 </span>
//               </div>

//               {booking.payment_status !== "paid" && booking.status !== "cancelled" && (
//                 <button
//                   className="pay-btn"
//                   onClick={() => handlePayment(booking.id)}
//                 >
//                   💚 Complete Payment
//                 </button>
//               )}

//               {booking.status !== "cancelled" && (
//                 <button
//                   className="cancel-btn"
//                   onClick={() => handleCancel(booking.id)}
//                 >
//                   ❌ Cancel Reservation
//                 </button>
//               )}

//               {booking.status === "cancelled" && (
//                 <div style={{padding: "1rem", background: "linear-gradient(135deg, #ffebee, #fce4ec)", borderRadius: "10px", color: "#c62828", textAlign: "center", marginTop: "1rem", fontWeight: "500", border: "2px solid #ef5350"}}>
//                   ✗ This reservation has been cancelled
//                 </div>
//               )}
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }
import React, { useState, useEffect } from "react";
import { bookingAPI } from "../services/api";
import API from "../services/api"; // ✅ use same axios instance
import { Link } from "react-router-dom"; // ✅ avoid page reload

export default function BookingList() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const fetchBookings = async () => {
    try {
      const { data } = await bookingAPI.myBookings();
      setBookings(data);
    } catch (error) {
      setMessage("❌ Error loading bookings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleCancel = async (id) => {
    if (!window.confirm("Are you sure you want to cancel this reservation?")) return;

    try {
      await bookingAPI.cancel(id);
      setMessage("✅ Reservation cancelled successfully!");
      fetchBookings();
    } catch (error) {
      setMessage("❌ Error cancelling reservation");
    }
  };

  const handlePayment = async (bookingId) => {
    try {
      const res = await API.post("/payments/create", {
        booking_id: bookingId
      });

      setMessage(`✅ Payment successful! Amount paid: ₹${res.data.amount}`);
      fetchBookings();
    } catch (error) {
      setMessage("❌ Payment processing failed");
    }
  };

  if (loading) {
    return (
      <div className="my-bookings-page">
        <p style={{ textAlign: "center", padding: "2rem" }}>
          ⏳ Loading your reservations...
        </p>
      </div>
    );
  }

  return (
    <div>
      {message && (
        <div
          className={`alert ${message.includes("✅") ? "success" : "error"}`}
          style={{ maxWidth: "800px", margin: "0 auto 2.5rem" }}
        >
          {message}
        </div>
      )}

      {bookings.length === 0 ? (
        <div style={{ textAlign: "center", padding: "4rem 2rem" }}>
          <h2 style={{ color: "#fff", marginBottom: "1rem" }}>
            No Reservations Yet
          </h2>
          <p style={{ color: "#d1d5db", marginBottom: "2rem" }}>
            Start booking your perfect dining experience today
          </p>

          {/* ✅ React Router link */}
          <Link to="/book" className="btn primary">
            Make a Reservation
          </Link>
        </div>
      ) : (
        <div className="booking-list">
          {bookings.map((booking) => (
            <div key={booking.id} className="booking-card">
              <h3>{booking.table_name}</h3>

              <p>
                <strong>📅 Date:</strong>{" "}
                {new Date(booking.booking_date).toLocaleDateString("en-IN")}
              </p>

              <p>
                <strong>🕒 Time:</strong> {booking.booking_time}
              </p>

              <p>
                <strong>👥 Guests:</strong> {booking.guests} of {booking.capacity}
              </p>

              <div className="status">
                {booking.status === "cancelled"
                  ? "❌ Cancelled"
                  : "✓ Confirmed"}
              </div>

              <div className="payment-status">
                <strong style={{ color: "#111" }}>💳 Payment</strong>
                <span
                  className={
                    booking.payment_status === "paid"
                      ? "payment-paid"
                      : "payment-pending"
                  }
                >
                  {booking.payment_status === "paid"
                    ? "✓ Paid (₹25)"
                    : "◆ Pending (₹25)"}
                </span>
              </div>

              {booking.payment_status !== "paid" &&
                booking.status !== "cancelled" && (
                  <button
                    className="pay-btn"
                    onClick={() => handlePayment(booking.id)}
                  >
                    💚 Complete Payment
                  </button>
                )}

              {booking.status !== "cancelled" && (
                <button
                  className="cancel-btn"
                  onClick={() => handleCancel(booking.id)}
                >
                  ❌ Cancel Reservation
                </button>
              )}

              {booking.status === "cancelled" && (
                <div className="cancelled-box">
                  ✗ This reservation has been cancelled
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
