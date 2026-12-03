
import React from "react";

function SearchBar({ city, setCity, onSearch }) {

    function handleSubmit(event) {
        event.preventDefault();

        if (city.trim() !== "") {
            onSearch(city.trim());
        }
    }

    return (
        <form className="search-form" onSubmit={handleSubmit}>

            <input
                type="text"
                placeholder="Enter a city name"
                value={city}
                onChange={(event) => setCity(event.target.value)}
            />

            <button type="submit">
                Search
            </button>

        </form>
    );
}

export default SearchBar;
