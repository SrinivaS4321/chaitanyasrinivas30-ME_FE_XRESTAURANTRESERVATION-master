
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./BookingModal.css";

function BookingModal({ restaurant, onClose }) {
  const navigate = useNavigate();

  const getDateString = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  const today = new Date();

  const maxDate = new Date();
  maxDate.setDate(maxDate.getDate() + 7);

  const [bookingDate, setBookingDate] = useState(
    getDateString(today)
  );

  const [selectedTime, setSelectedTime] = useState("");
  const [error, setError] = useState("");

  const timeSlots = {
    Morning: [
      "09:00 AM",
      "10:00 AM",
      "11:00 AM"
    ],
    Afternoon: [
      "12:00 PM",
      "01:00 PM",
      "02:00 PM",
      "03:00 PM",
      "04:00 PM"
    ],
    Evening: [
      "05:00 PM",
      "06:00 PM",
      "07:00 PM",
      "08:00 PM",
      "09:00 PM"
    ]
  };

  const handleBooking = () => {
    if (!bookingDate || !selectedTime) {
      setError("Please select date and time.");
      return;
    }

    const selectedDate = new Date(
      `${bookingDate}T00:00:00`
    );

    const firstDate = new Date(
      `${getDateString(today)}T00:00:00`
    );

    const lastDate = new Date(
      `${getDateString(maxDate)}T00:00:00`
    );

    if (
      selectedDate < firstDate ||
      selectedDate > lastDate
    ) {
      setError("Select a date within 7 days.");
      return;
    }

    const booking = {
      id: Date.now(),
      restaurantName:
        restaurant.restaurantName ||
        restaurant.name ||
        "Restaurant",
      address: restaurant.address || "",
      city: restaurant.city || "",
      state: restaurant.state || "",
      rating: restaurant.rating ?? "",
      date: bookingDate,
      time: selectedTime
    };

    let bookings = [];

    try {
      const saved = JSON.parse(
        localStorage.getItem("bookings") || "[]"
      );

      bookings = Array.isArray(saved) ? saved : [];
    } catch {
      bookings = [];
    }

    bookings.push(booking);

    localStorage.setItem(
      "bookings",
      JSON.stringify(bookings)
    );

    onClose();

    navigate("/my-bookings");
  };

  const selectedDay =
    bookingDate === getDateString(today)
      ? "Today"
      : new Date(
          `${bookingDate}T00:00:00`
        ).toLocaleDateString("en-US", {
          weekday: "long"
        });

  return (
    <div
      className="booking-overlay"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="booking-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-heading"
      >

        <button
          className="close-btn"
          onClick={onClose}
          aria-label="Close booking modal"
        >
          ×
        </button>

        <h2 id="booking-heading">
          Book Your Reservation
        </h2>

        <div className="booking-restaurant">
          <h3>
            {restaurant.restaurantName ||
              restaurant.name}
          </h3>

          <p>{restaurant.address}</p>
        </div>

        {/* Date Selection */}

        <div className="booking-date-section">

          <h3>Select Reservation Date</h3>

          <p>Choose a date within the next 7 days.</p>

          <input
            type="date"
            value={bookingDate}
            min={getDateString(today)}
            max={getDateString(maxDate)}
            onChange={(event) => {
              setBookingDate(event.target.value);
              setSelectedTime("");
              setError("");
            }}
          />

        </div>

        {/* Time Selection */}

        <div className="booking-time-section">

          <h3>Select Available Time</h3>

          <p>{selectedDay}</p>

          {Object.entries(timeSlots).map(
            ([period, slots]) => (

              <div
                className="time-period"
                key={period}
              >

                <p>{period}</p>

                <div className="time-slot-container">

                  {slots.map((slot) => (

                    <button
                      type="button"
                      key={slot}
                      className={
                        selectedTime === slot
                          ? "time-slot selected"
                          : "time-slot"
                      }
                      onClick={() => {
                        setSelectedTime(slot);
                        setError("");
                      }}
                    >
                      {slot}
                    </button>

                  ))}

                </div>

              </div>

            )
          )}

        </div>

        {error && (
          <p className="booking-error">
            {error}
          </p>
        )}

        <button
          className="confirm-booking-btn"
          onClick={handleBooking}
        >
          Confirm Booking
        </button>

      </div>
    </div>
  );
}

export default BookingModal;
