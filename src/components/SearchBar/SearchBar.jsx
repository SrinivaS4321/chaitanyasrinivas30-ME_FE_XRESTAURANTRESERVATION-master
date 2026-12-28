import React, { useState } from "react";

function SearchBar({ onSearch, placeholder = "Search restaurants..." }) {
  const [searchText, setSearchText] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (searchText.trim()) {
      onSearch(searchText.trim());
    }
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        value={searchText}
        onChange={(event) => setSearchText(event.target.value)}
        placeholder={placeholder}
        aria-label="Search"
      />

      <button type="submit">
        Search
      </button>
    </form>
  );
}

export default SearchBar;