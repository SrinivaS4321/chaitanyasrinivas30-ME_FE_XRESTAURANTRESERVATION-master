import React from "react";

function Offers() {
  const offers = [
    {
      id: 1,
      title: "Discover New Restaurants",
      description:
        "Explore new dining places and find your next favourite restaurant.",
      label: "Explore",
    },
    {
      id: 2,
      title: "Easy Table Reservations",
      description:
        "Reserve your table in just a few simple steps.",
      label: "Book Now",
    },
    {
      id: 3,
      title: "Plan Your Next Meal",
      description:
        "Choose a convenient date and time for your dining experience.",
      label: "Get Started",
    },
  ];

  return (
    <section className="offers-section">
      <div className="offers-heading">
        <h2>Special Offers</h2>
        <p>Make your next dining experience special.</p>
      </div>

      <div className="offers-container">
        {offers.map((offer) => (
          <div className="offer-card" key={offer.id}>
            <span className="offer-label">{offer.label}</span>
            <h3>{offer.title}</h3>
            <p>{offer.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Offers;