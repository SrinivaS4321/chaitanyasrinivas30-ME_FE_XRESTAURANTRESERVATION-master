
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

  // Fetch states
  useEffect(() => {
    fetch(`${API}/states`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to load states");
        }
        return response.json();
      })
      .then((data) => {
        const result = Array.isArray(data)
          ? data
          : data.states || data.data || [];

        setStates(
          result
            .map((item) =>
              typeof item === "string"
                ? item
                : item.name || item.state || item.stateName
            )
            .filter(Boolean)
        );
      })
      .catch((err) => {
        console.error(err);
        setError("Unable to load states.");
      })
      .finally(() => setLoadingStates(false));
  }, []);

  // Fetch cities when state changes
  useEffect(() => {
    if (!selectedState) {
      setCities([]);
      setSelectedCity("");
      return;
    }

    setLoadingCities(true);
    setCities([]);
    setSelectedCity("");

    fetch(`${API}/cities/${encodeURIComponent(selectedState)}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to load cities");
        }
        return response.json();
      })
      .then((data) => {
        const result = Array.isArray(data)
          ? data
          : data.cities || data.data || [];

        setCities(
          result
            .map((item) =>
              typeof item === "string"
                ? item
                : item.name || item.city || item.cityName
            )
            .filter(Boolean)
        );
      })
      .catch((err) => {
        console.error(err);
        setError("Unable to load cities.");
      })
      .finally(() => setLoadingCities(false));
  }, [selectedState]);

  const handleSearch = (event) => {
    event.preventDefault();

    if (!selectedState || !selectedCity) {
      setError("Please select both state and city.");
      return;
    }

    navigate("/search", {
      state: {
        state: selectedState,
        city: selectedCity,
      },
    });
  };

  return (
    <div className="home-page">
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
          <img src="/assets/chef-avatar.png" alt="Restaurant chef" />
        </div>
      </section>

      <section className="search-section" id="restaurant-search">
        <h2>Find Restaurants</h2>
        <p>Select your preferred state and city.</p>

        <form onSubmit={handleSearch}>
          {/* State dropdown */}
          <div id="state" className="form-group">
            <label htmlFor="stateSelect">Select State</label>

            <button
              type="button"
              id="stateSelect"
              onClick={() => {
                setShowStates((previous) => !previous);
                setShowCities(false);
              }}
            >
              {selectedState ||
                (loadingStates ? "Loading states..." : "Select State")}
            </button>

            {showStates && !loadingStates && (
              <ul>
                {states.map((state) => (
                  <li
                    key={state}
                    onClick={() => {
                      setSelectedState(state);
                      setShowStates(false);
                      setError("");
                    }}
                  >
                    {state}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* City dropdown */}
          <div id="city" className="form-group">
            <label htmlFor="citySelect">Select City</label>

            <button
              type="button"
              id="citySelect"
              disabled={!selectedState || loadingCities}
              onClick={() => {
                setShowCities((previous) => !previous);
                setShowStates(false);
              }}
            >
              {selectedCity ||
                (loadingCities ? "Loading cities..." : "Select City")}
            </button>

            {showCities && !loadingCities && (
              <ul>
                {cities.map((city) => (
                  <li
                    key={city}
                    onClick={() => {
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
          </div>

          <button type="submit" id="searchBtn">
            Search
          </button>
        </form>

        {error && <p className="error-message">{error}</p>}
      </section>
    </div>
  );
}

export default Home;
