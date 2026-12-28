
import React from "react";
import "./RestaurantCard.css";

function RestaurantCard({ restaurant, onBook }) {
  const name =
    restaurant.restaurantName ||
    restaurant.restaurant_name ||
    restaurant.name ||
    "Restaurant";

  const rating =
    restaurant.rating ??
    restaurant.overallRating ??
    "N/A";

  return (
    <div className="restaurant-card">
      <div className="restaurant-card-image">
        {restaurant.image && (
          <img src={restaurant.image} alt={name} />
        )}
      </div>

      <div className="restaurant-card-content">
        <h3>{name}</h3>

        <p>
          <strong>Address:</strong>{" "}
          {restaurant.address || "Not available"}
        </p>

        <p>
          <strong>City:</strong>{" "}
          {restaurant.city || "Not available"}
        </p>

        <p>
          <strong>State:</strong>{" "}
          {restaurant.state || "Not available"}
        </p>

        <p>
          <strong>Overall Rating:</strong> ⭐ {rating}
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
