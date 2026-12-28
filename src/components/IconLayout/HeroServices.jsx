import React from "react";
import IconCard from "../IconCard/IconCard";

function HeroServices() {
  const services = [
    {
      id: 1,
      icon: "🍽️",
      title: "Find Restaurants",
      description:
        "Discover the best restaurants around you and explore different cuisines.",
    },
    {
      id: 2,
      icon: "📅",
      title: "Easy Reservations",
      description:
        "Book your favourite restaurant quickly with our simple reservation process.",
    },
    {
      id: 3,
      icon: "⭐",
      title: "Best Experience",
      description:
        "Enjoy memorable dining experiences with family and friends.",
    },
  ];

  return (
    <section className="hero-services">
      <div className="hero-services-heading">
        <h2>Why Choose Us?</h2>
        <p>Everything you need for a great dining experience.</p>
      </div>

      <div className="hero-services-container">
        {services.map((service) => (
          <IconCard
            key={service.id}
            icon={service.icon}
            title={service.title}
            description={service.description}
          />
        ))}
      </div>
    </section>
  );
}

export default HeroServices;
