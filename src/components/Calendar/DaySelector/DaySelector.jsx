

import React from "react";
import styles from "./DaySelector.module.css";

function DaySelector({
  selectedDate,
  onDateChange,
  days = 7
}) {
  const getDateString = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  const availableDays = [];

  for (let i = 0; i <= days; i++) {
    const date = new Date();
    date.setDate(date.getDate() + i);

    availableDays.push({
      date: getDateString(date),
      day: i === 0
        ? "Today"
        : date.toLocaleDateString("en-US", {
            weekday: "short"
          }),
      number: date.getDate(),
      month: date.toLocaleDateString("en-US", {
        month: "short"
      })
    });
  }

  return (
    <div className={styles.daySelector}>

      {availableDays.map((item) => (

        <button
          type="button"
          key={item.date}
          className={
            selectedDate === item.date
              ? styles.activeDay
              : styles.dayButton
          }
          onClick={() => onDateChange(item.date)}
        >

          <span>{item.day}</span>

          <strong>{item.number}</strong>

          <small>{item.month}</small>

        </button>

      ))}

    </div>
  );
}

export default DaySelector;
