import React from "react";
import Accordion from "../../Accordion/Accordion";

function FAQs() {
  const questions = [
    {
      id: 1,
      question: "How can I book a restaurant?",
      answer:
        "Select your state and city, search for restaurants, and click Book FREE Reservation.",
    },
    {
      id: 2,
      question: "Can I choose my reservation date?",
      answer:
        "Yes. You can select a date from today up to the next seven days.",
    },
    {
      id: 3,
      question: "Can I select a reservation time?",
      answer:
        "Yes. You can select an available time from the Morning, Afternoon, or Evening slots.",
    },
    {
      id: 4,
      question: "Where can I see my bookings?",
      answer:
        "Visit the My Bookings page from the navigation bar to view your saved reservations.",
    },
    {
      id: 5,
      question: "Is the reservation free?",
      answer:
        "Yes. The application provides free restaurant reservations.",
    },
  ];

  return (
    <section className="faqs-section">
      <div className="faqs-heading">
        <h2>Frequently Asked Questions</h2>
        <p>Find answers to common questions about reservations.</p>
      </div>

      <div className="faqs-list">
        {questions.map((item) => (
          <Accordion key={item.id} title={item.question}>
            <p>{item.answer}</p>
          </Accordion>
        ))}
      </div>
    </section>
  );
}

export default FAQs;