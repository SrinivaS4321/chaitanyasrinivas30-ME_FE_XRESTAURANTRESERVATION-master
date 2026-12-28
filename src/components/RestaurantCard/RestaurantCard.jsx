
import React from "react";
import "./RestaurantCard.css";

function RestaurantCard({ restaurant, onBook }) {
  const name =
    restaurant.restaurantName ||
    restaurant.name ||
    "Restaurant";

  const rating =
    restaurant.rating ??
    restaurant.overallRating ??
    "N/A";

  return (
    <div className="restaurant-card">

      <div className="restaurant-card-image">
        <img
  src={restaurant.image || "/assets/restaurant.png"}
  alt={name}
  onError={(e) => {
    e.currentTarget.style.display = "none";
  }}
/>
      </div>

      <div className="restaurant-card-content">

        <h3>{name}</h3>

        <p>
          <strong>Address:</strong>{" "}
          {restaurant.address}
        </p>

        <p>
          <strong>City:</strong>{" "}
          {restaurant.city}
        </p>

        <p>
          <strong>State:</strong>{" "}
          {restaurant.state}
        </p>

        <p>
          <strong>Overall Rating:</strong>{" "}
          ⭐ {rating}
        </p>

        <button
          type="button"
          onClick={() => onBook(restaurant)}
        >
          Book FREE Reservation
        </button>

      </div>

    </div>
  );
}

export default RestaurantCard;
