import React from "react";

function PatientCaring() {
  return (
    <section className="patient-caring">
      <div className="patient-caring-image">
        <img
          src="/assets/restaurant-experience.png"
          alt="People enjoying a restaurant dining experience"
        />
      </div>

      <div className="patient-caring-content">
        <h2>We Care About Your Dining Experience</h2>

        <p>
          We make restaurant discovery and reservations simple.
          Find a restaurant, choose your preferred date and time,
          and enjoy a wonderful dining experience.
        </p>

        <ul>
          <li>Easy restaurant discovery</li>
          <li>Simple reservation process</li>
          <li>Flexible booking dates</li>
          <li>Convenient booking management</li>
        </ul>
      </div>
    </section>
  );
}

export default PatientCaring;