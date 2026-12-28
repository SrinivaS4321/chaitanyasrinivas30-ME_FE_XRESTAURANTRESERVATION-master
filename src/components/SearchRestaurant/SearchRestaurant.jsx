import React, { useState } from "react";
import RestaurantCard from "../RestaurantCard/RestaurantCard";
import BookingModal from "../BookingModal/BookingModal";

function SearchRestaurant({ restaurants = [], city = "" }) {
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);

  const handleBook = (restaurant) => {
    setSelectedRestaurant(restaurant);
  };

  const handleClose = () => {
    setSelectedRestaurant(null);
  };

  return (
    <section className="search-restaurant">
      <div className="search-restaurant-heading">
        <h1>
          {restaurants.length} restaurants available in {city}
        </h1>
      </div>

      {restaurants.length === 0 ? (
        <p className="no-restaurants">
          No restaurants found in this city.
        </p>
      ) : (
        <div className="restaurant-list">
          {restaurants.map((restaurant, index) => (
            <RestaurantCard
              key={restaurant.id || restaurant._id || index}
              restaurant={restaurant}
              onBook={handleBook}
            />
          ))}
        </div>
      )}

      {selectedRestaurant && (
        <BookingModal
          restaurant={selectedRestaurant}
          onClose={handleClose}
        />
      )}
    </section>
  );
}

export default SearchRestaurant;