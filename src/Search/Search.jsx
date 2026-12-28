
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import RestaurantCard from "../components/RestaurantCard/RestaurantCard";
import BookingModal from "../components/BookingModal/BookingModal";

const API = "https://restaurantdata.onrender.com";

function Search() {
  const location = useLocation();
  const navigate = useNavigate();

  const selectedState = location.state?.state;
  const selectedCity = location.state?.city;

  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);

  useEffect(() => {
    if (!selectedState || !selectedCity) {
      setError("Please select a state and city first.");
      setLoading(false);
      return;
    }

    const fetchRestaurants = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API}/restaurants?state=${encodeURIComponent(
            selectedState
          )}&city=${encodeURIComponent(selectedCity)}`
        );

        if (!response.ok) {
          throw new Error("Unable to fetch restaurants");
        }

        const data = await response.json();

        const result = Array.isArray(data)
          ? data
          : data.restaurants || data.data || [];

        setRestaurants(result);
      } catch (err) {
        console.error("Restaurant API Error:", err);
        setError("Unable to load restaurants. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurants();
  }, [selectedState, selectedCity]);

  if (!selectedState || !selectedCity) {
    return (
      <div className="search-page">
        <h1>Please select a location first.</h1>
        <button onClick={() => navigate("/")}>
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="search-page">

      <div className="search-header">
        <h1>
          {loading
            ? "Finding restaurants..."
            : `${restaurants.length} restaurants available in ${selectedCity}`}
        </h1>

        <p>
          Restaurants in {selectedCity}, {selectedState}
        </p>
      </div>

      {loading && (
        <div className="loading-container">
          <div className="loader"></div>
          <p>Loading restaurants. Please wait...</p>
        </div>
      )}

      {error && (
        <div className="error-container">
          <p>{error}</p>
          <button onClick={() => navigate("/")}>
            Search Again
          </button>
        </div>
      )}

      {!loading && !error && restaurants.length === 0 && (
        <div className="no-results">
          <h2>No restaurants found</h2>
          <p>Try selecting another city.</p>
          <button onClick={() => navigate("/")}>
            Back to Search
          </button>
        </div>
      )}

      {!loading && !error && restaurants.length > 0 && (
        <div className="restaurant-list">

          {restaurants.map((restaurant, index) => (
            <RestaurantCard
              key={index}
              restaurant={restaurant}
              onBook={() => setSelectedRestaurant(restaurant)}
            />
          ))}

        </div>
      )}

      {selectedRestaurant && (
        <BookingModal
          restaurant={selectedRestaurant}
          onClose={() => setSelectedRestaurant(null)}
        />
      )}

    </div>
  );
}

export default Search;
