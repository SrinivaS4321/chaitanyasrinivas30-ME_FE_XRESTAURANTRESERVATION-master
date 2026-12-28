import React from "react";

function OurFamilies() {
  const families = [
    {
      id: 1,
      icon: "👨‍👩‍👧‍👦",
      title: "Family Dining",
      description:
        "Find comfortable restaurants for memorable family meals.",
    },
    {
      id: 2,
      icon: "💑",
      title: "Couple Dining",
      description:
        "Discover lovely places for special moments together.",
    },
    {
      id: 3,
      icon: "👥",
      title: "Friends & Groups",
      description:
        "Explore restaurants suitable for spending time with friends.",
    },
  ];

  return (
    <section className="our-families">
      <div className="our-families-heading">
        <h2>Dining for Everyone</h2>
        <p>Find the perfect restaurant for every occasion.</p>
      </div>

      <div className="families-container">
        {families.map((family) => (
          <div className="family-card" key={family.id}>
            <div className="family-icon">{family.icon}</div>
            <h3>{family.title}</h3>
            <p>{family.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default OurFamilies;