
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const API = "https://restaurantdata.onrender.com";

function Home() {
  const navigate = useNavigate();

  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);

  const [selectedState, setSelectedState] = useState("");
  const [selectedCity, setSelectedCity] = useState("");

  const [showStates, setShowStates] = useState(false);
  const [showCities, setShowCities] = useState(false);

  const [loadingStates, setLoadingStates] = useState(true);
  const [loadingCities, setLoadingCities] = useState(false);

  const [error, setError] = useState("");

  // Fetch all states
  useEffect(() => {
    const fetchStates = async () => {
      try {
        const response = await fetch(`${API}/states`);

        if (!response.ok) {
          throw new Error("Failed to load states");
        }

        const data = await response.json();

        const result = Array.isArray(data)
          ? data
          : data.states || data.data || [];

        const stateList = result
          .map((item) =>
            typeof item === "string"
              ? item
              : item.name || item.state || item.stateName
          )
          .filter(Boolean);

        setStates(stateList);
      } catch (err) {
        console.error("States API error:", err);
        setError("Unable to load states. Please try again.");
      } finally {
        setLoadingStates(false);
      }
    };

    fetchStates();
  }, []);

  // Fetch cities whenever selected state changes
  useEffect(() => {
    if (!selectedState) {
      setCities([]);
      setSelectedCity("");
      return;
    }

    const fetchCities = async () => {
      try {
        setLoadingCities(true);
        setCities([]);
        setSelectedCity("");
        setError("");

        const response = await fetch(
          `${API}/cities/${encodeURIComponent(selectedState)}`
        );

        if (!response.ok) {
          throw new Error("Failed to load cities");
        }

        const data = await response.json();

        const result = Array.isArray(data)
          ? data
          : data.cities || data.data || [];

        const cityList = result
          .map((item) =>
            typeof item === "string"
              ? item
              : item.name || item.city || item.cityName
          )
          .filter(Boolean);

        setCities(cityList);
      } catch (err) {
        console.error("Cities API error:", err);
        setError("Unable to load cities. Please try again.");
      } finally {
        setLoadingCities(false);
      }
    };

    fetchCities();
  }, [selectedState]);

  // Select state
  const handleStateClick = () => {
    setShowStates(true);
    setShowCities(false);
  };

  // Select city
  const handleCityClick = () => {
    if (!selectedState || loadingCities) {
      return;
    }

    setShowCities(true);
    setShowStates(false);
  };

  // Search restaurants
  const handleSearch = (event) => {
    event.preventDefault();

    if (!selectedState || !selectedCity) {
      setError("Please select both state and city.");
      return;
    }

    setError("");

    navigate("/search", {
      state: {
        state: selectedState,
        city: selectedCity,
      },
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

      {/* Restaurant Search Section */}
      <section
        className="search-section"
        id="restaurant-search"
      >
        <h2>Find Restaurants</h2>

        <p>Select your preferred state and city.</p>

        <form onSubmit={handleSearch}>

          {/* State Dropdown */}
          <div
            id="state"
            className="form-group"
            onClick={handleStateClick}
          >
            <label htmlFor="stateSelect">
              Select State
            </label>

            <button
              type="button"
              id="stateSelect"
            >
              {selectedState ||
                (loadingStates
                  ? "Loading states..."
                  : "Select State")}
            </button>

            {showStates && !loadingStates && (
              <ul>
                {states.map((state) => (
                  <li
                    key={state}
                    onClick={(event) => {
                      event.stopPropagation();

                      setSelectedState(state);
                      setShowStates(false);
                      setShowCities(false);
                      setError("");
                    }}
                  >
                    {state}
                  </li>
                ))}
              </ul>
            )}

            {!loadingStates && states.length === 0 && (
              <p>No states available.</p>
            )}
          </div>

          {/* City Dropdown */}
          <div
            id="city"
            className="form-group"
            onClick={handleCityClick}
          >
            <label htmlFor="citySelect">
              Select City
            </label>

            <button
              type="button"
              id="citySelect"
              disabled={!selectedState || loadingCities}
            >
              {selectedCity ||
                (loadingCities
                  ? "Loading cities..."
                  : "Select City")}
            </button>

            {showCities && !loadingCities && (
              <ul>
                {cities.map((city) => (
                  <li
                    key={city}
                    onClick={(event) => {
                      event.stopPropagation();

                      setSelectedCity(city);
                      setShowCities(false);
                      setError("");
                    }}
                  >
                    {city}
                  </li>
                ))}
              </ul>
            )}

            {selectedState &&
              !loadingCities &&
              cities.length === 0 && (
                <p>No cities available.</p>
              )}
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
          <p className="error-message">
            {error}
          </p>
        )}
      </section>
    </div>
  );
}

export default Home;
