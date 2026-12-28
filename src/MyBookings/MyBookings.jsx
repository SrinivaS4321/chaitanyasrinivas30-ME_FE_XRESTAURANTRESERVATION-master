
import React, { useEffect, useState } from "react";
import "./MyBookings.css";

function MyBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const savedBookings = localStorage.getItem("bookings");

    if (savedBookings) {
      try {
        const parsedBookings = JSON.parse(savedBookings);

        if (Array.isArray(parsedBookings)) {
          setBookings(parsedBookings);
        }
      } catch (error) {
        console.error("Error loading bookings:", error);
      }
    }
  }, []);

  const formatDate = (date) => {
    if (!date) return "Date not available";

    return new Date(`${date}T00:00:00`).toLocaleDateString(
      "en-IN",
      {
        day: "numeric",
        month: "long",
        year: "numeric"
      }
    );
  };

  const cancelBooking = (id) => {
    const updatedBookings = bookings.filter(
      (booking) => booking.id !== id
    );

    localStorage.setItem(
      "bookings",
      JSON.stringify(updatedBookings)
    );

    setBookings(updatedBookings);
  };

  return (
    <div className="my-bookings-page">

      <div className="bookings-header">
        <h1>My Bookings</h1>

        <p>
          Manage all your restaurant reservations.
        </p>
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

                <h2>
                  {booking.restaurantName || booking.name}
                </h2>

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
                  {formatDate(booking.date)}
                </p>

                <p>
                  <strong>Reservation Time:</strong>{" "}
                  {booking.time}
                </p>

              </div>

              <button
                className="cancel-booking-btn"
                onClick={() => cancelBooking(booking.id)}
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
