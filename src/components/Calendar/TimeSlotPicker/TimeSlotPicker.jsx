
import React from "react";

function TimeSlotPicker({
  selectedTime,
  onTimeChange,
  availableSlots
}) {
  const defaultSlots = {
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

  const slots = availableSlots || defaultSlots;

  return (
    <div className="time-slot-picker">

      <h3>Select Available Time</h3>

      {Object.entries(slots).map(
        ([period, times]) => (

          <div className="time-period" key={period}>

            <p>{period}</p>

            <div className="time-options">

              {times.map((time) => (

                <button
                  type="button"
                  key={time}
                  className={
                    selectedTime === time
                      ? "time-option selected"
                      : "time-option"
                  }
                  onClick={() => onTimeChange(time)}
                >
                  {time}
                </button>

              ))}

            </div>

          </div>

        )
      )}

    </div>
  );
}

export default TimeSlotPicker;
