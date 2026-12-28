import React, { useState } from "react";

function SmsForm() {
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!/^[6-9]\d{9}$/.test(phone)) {
      setMessage("Please enter a valid 10-digit mobile number.");
      return;
    }

    setMessage("Thank you! Your number has been submitted.");
    setPhone("");
  };

  return (
    <section className="sms-form-section">
      <h2>Get Updates on Your Phone</h2>

      <p>Enter your mobile number to receive restaurant updates.</p>

      <form className="sms-form" onSubmit={handleSubmit}>
        <input
          type="tel"
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          placeholder="Enter your mobile number"
          maxLength="10"
          aria-label="Mobile number"
          required
        />

        <button type="submit">Submit</button>
      </form>

      {message && <p className="sms-message">{message}</p>}
    </section>
  );
}

export default SmsForm;