
import React, { useState } from "react";
import "./Calendar.css";

function Calendar({
  selectedDate,
  onDateChange,
  maxDays = 7
}) {
  const [activeDate, setActiveDate] = useState(
    selectedDate || getFormattedDate(new Date())
  );

  function getFormattedDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  }

  const dates = [];

  for (let i = 0; i <= maxDays; i++) {
    const date = new Date();
    date.setDate(date.getDate() + i);

    dates.push({
      value: getFormattedDate(date),
      day: date.toLocaleDateString("en-US", {
        weekday: "short"
      }),
      number: date.getDate(),
      month: date.toLocaleDateString("en-US", {
        month: "short"
      }),
      label: i === 0 ? "Today" : null
    });
  }

  const handleDateSelect = (date) => {
    setActiveDate(date);
    
    if (onDateChange) {
      onDateChange(date);
    }
  };

  return (
    <div className="calendar-container">

      <h3>Select Reservation Date</h3>

      <div className="calendar-days">

        {dates.map((date) => (

          <button
            type="button"
            key={date.value}
            className={`calendar-day ${
              activeDate === date.value ? "active" : ""
            }`}
            onClick={() => handleDateSelect(date.value)}
          >

            <span className="calendar-day-name">
              {date.label || date.day}
            </span>

            <strong>{date.number}</strong>

            <span className="calendar-month">
              {date.month}
            </span>

          </button>

        ))}

      </div>

    </div>
  );
}

export default Calendar;
