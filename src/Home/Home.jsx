
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const API = "https://restaurantdata.onrender.com";

function Home() {
  const navigate = useNavigate();

  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);

  const [selectedState, setSelectedState] = useState("");
  const [selectedCity, setSelectedCity] = useState("");

  const [loadingStates, setLoadingStates] = useState(true);
  const [loadingCities, setLoadingCities] = useState(false);
  const [error, setError] = useState("");

  // Fetch all states
  useEffect(() => {
    fetch(`${API}/states`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch states");
        }
        return response.json();
      })
      .then((data) => {
        const result = Array.isArray(data)
          ? data
          : data.states || data.data || [];

        setStates(
          result.map((item) =>
            typeof item === "string"
              ? item
              : item.name || item.state || item.stateName
          ).filter(Boolean)
        );
      })
      .catch(() => {
        setError("Unable to load states. Please try again.");
      })
      .finally(() => {
        setLoadingStates(false);
      });
  }, []);

  // Fetch cities whenever state changes
  useEffect(() => {
    if (!selectedState) {
      setCities([]);
      setSelectedCity("");
      return;
    }

    setLoadingCities(true);
    setCities([]);
    setSelectedCity("");
    setError("");

    fetch(`${API}/cities/${encodeURIComponent(selectedState)}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch cities");
        }
        return response.json();
      })
      .then((data) => {
        const result = Array.isArray(data)
          ? data
          : data.cities || data.data || [];

        setCities(
          result.map((item) =>
            typeof item === "string"
              ? item
              : item.name || item.city || item.cityName
          ).filter(Boolean)
        );
      })
      .catch(() => {
        setError("Unable to load cities. Please try again.");
      })
      .finally(() => {
        setLoadingCities(false);
      });
  }, [selectedState]);

  // Search restaurants
  const handleSearch = (event) => {
    event.preventDefault();

    if (!selectedState || !selectedCity) {
      setError("Please select both state and city.");
      return;
    }

    navigate("/search", {
      state: {
        state: selectedState,
        city: selectedCity
      }
    });
  };

  return (
    <div className="home-page">

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Find Your Perfect Dining Experience</h1>

          <p>
            Discover amazing restaurants and reserve
            your table with ease.
          </p>

          <a href="#restaurant-search" className="hero-button">
            Find Restaurants
          </a>
        </div>

        <div className="hero-image">
          <img
            src="/assets/chef-avatar.png"
            alt="Restaurant chef"
          />
        </div>
      </section>

      {/* Restaurant Search */}
      <section
        className="search-section"
        id="restaurant-search"
      >
        <h2>Find Restaurants</h2>

        <p>Select your preferred state and city.</p>

        <form onSubmit={handleSearch}>

          {/* State Dropdown */}
          <div id="state" className="form-group">
            <label htmlFor="stateSelect">
              Select State
            </label>

            <select
              id="stateSelect"
              value={selectedState}
              onChange={(event) =>
                setSelectedState(event.target.value)
              }
              disabled={loadingStates}
            >
              <option value="">
                {loadingStates
                  ? "Loading states..."
                  : "Select State"}
              </option>

              {states.map((state, index) => (
                <option key={index} value={state}>
                  {state}
                </option>
              ))}
            </select>
          </div>

          {/* City Dropdown */}
          <div id="city" className="form-group">
            <label htmlFor="citySelect">
              Select City
            </label>

            <select
              id="citySelect"
              value={selectedCity}
              onChange={(event) =>
                setSelectedCity(event.target.value)
              }
              disabled={!selectedState || loadingCities}
            >
              <option value="">
                {loadingCities
                  ? "Loading cities..."
                  : "Select City"}
              </option>

              {cities.map((city, index) => (
                <option key={index} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>

          {/* Search Button */}
          <button
            type="submit"
            id="searchBtn"
          >
            Search
          </button>

        </form>

        {error && (
          <p className="error-message">{error}</p>
        )}
      </section>

    </div>
  );
}

export default Home;
