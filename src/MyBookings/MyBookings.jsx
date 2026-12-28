
import React, { useEffect, useState } from "react";
import "./MyBookings.css";

function MyBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("bookings") || "[]"
      );

      setBookings(Array.isArray(saved) ? saved : []);
    } catch (error) {
      console.error("Error loading bookings:", error);
      setBookings([]);
    }
  }, []);

  const formatDate = (date) => {
    if (!date) return "Date not available";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return date;

    return parsedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const cancelBooking = (booking, index) => {
    const updated = bookings.filter((item, itemIndex) =>
      booking.id
        ? item.id !== booking.id
        : itemIndex !== index
    );

    localStorage.setItem("bookings", JSON.stringify(updated));
    setBookings(updated);
  };

  return (
    <div className="my-bookings-page">
      <div className="bookings-header">
        <h1>My Bookings</h1>
        <p>Manage all your restaurant reservations.</p>
      </div>

      {bookings.length === 0 ? (
        <div className="no-bookings">
          <h2>No Bookings Found</h2>
          <p>
            You haven't made any restaurant reservations yet.
          </p>
        </div>
      ) : (
        <div className="bookings-container">
          {bookings.map((booking, index) => (
            <div
              className="booking-card"
              key={booking.id || index}
            >
              <div className="booking-card-content">
                <h3>
                  {booking.restaurantName ||
                    booking.restaurant_name ||
                    booking.name ||
                    "Restaurant"}
                </h3>

                <p>
                  <strong>Rating:</strong>{" "}
                  {booking.rating ?? "N/A"}
                </p>

                <p>
                  <strong>Address:</strong>{" "}
                  {booking.address || "Not available"}
                </p>

                <p>
                  <strong>City:</strong>{" "}
                  {booking.city || "Not available"}
                </p>

                <p>
                  <strong>State:</strong>{" "}
                  {booking.state || "Not available"}
                </p>

                <p>
                  <strong>Reservation Date:</strong>{" "}
                  {formatDate(booking.bookingDate || booking.date)}
                </p>

                <p>
                  <strong>Reservation Time:</strong>{" "}
                  {booking.bookingTime || booking.time || "Not available"}
                </p>
              </div>

              <button
                className="cancel-booking-btn"
                onClick={() => cancelBooking(booking, index)}
              >
                Cancel Booking
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyBookings;
